import {
  Divider,
  Grid,
  GridItem,
  Input,
  Text,
  VStack,
  useToast
} from '@chakra-ui/react'
import React, { useCallback, useEffect, useState } from 'react'
import { useMacroContext } from '../../../../contexts/macroContext'
import { LoopEventAction } from '../../../../types'
import { BoxText } from '../EditArea'

interface Props {
  selectedElementId: number
  selectedElement: LoopEventAction
}

export default function LoopForm({
  selectedElementId,
  selectedElement
}: Props) {
  const [loopCount, setLoopCount] = useState(selectedElement.data.count)
  const { updateElement } = useMacroContext()
  const toast = useToast()

  useEffect(() => {
    setLoopCount(selectedElement.data.count)
  }, [selectedElement])

  const onLoopCountChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setLoopCount(Number(event.target.value))
    },
    []
  )

  const onInputBlur = useCallback(() => {
    if (Number.isNaN(loopCount)) return

    const count = Math.max(1, Math.floor(loopCount))
    if (count !== loopCount) {
      toast({
        title: 'Loop count adjusted',
        description: 'Loop count must be a whole number of at least 1.',
        status: 'info',
        duration: 4000,
        isClosable: true
      })
      setLoopCount(count)
    }

    updateElement(
      {
        ...selectedElement,
        data: { ...selectedElement.data, count }
      },
      selectedElementId
    )
  }, [loopCount, selectedElement, selectedElementId, toast, updateElement])

  return (
    <>
      <BoxText>Loop</BoxText>
      <Divider />
      <Grid templateRows="20px 1fr" gap="2" w="full">
        <GridItem w="full" h="8px" alignItems="center" justifyContent="center">
          <Text fontSize={['xs', 'sm', 'md']} fontWeight="semibold">
            Repeat count
          </Text>
        </GridItem>
        <VStack w="full" alignItems="start">
          <Input
            type="number"
            min={1}
            step={1}
            variant="brandAccent"
            value={loopCount}
            onChange={onLoopCountChange}
            onBlur={onInputBlur}
            isInvalid={Number.isNaN(loopCount)}
          />
          <Text fontSize="sm">
            Repeats the wrapped {selectedElement.data.sequence.length}{' '}
            element(s).
          </Text>
        </VStack>
      </Grid>
    </>
  )
}
