import { t } from 'elysia'

export const EndpointParamsSchema = t.String()

export const TextRecognitionModeParamsSchema = t.UnionEnum(['Handwritten', 'Printed'], {
  default: undefined,
})
