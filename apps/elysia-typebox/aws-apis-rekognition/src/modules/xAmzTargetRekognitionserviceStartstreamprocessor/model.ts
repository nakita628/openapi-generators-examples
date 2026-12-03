import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRekognitionserviceStartstreamprocessorModel = {
  StartStreamProcessorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('RekognitionService.StartStreamProcessor'),
  }),
} as const

export type XAmzTargetRekognitionserviceStartstreamprocessorModel = {
  [k in keyof typeof XAmzTargetRekognitionserviceStartstreamprocessorModel]: UnwrapSchema<
    (typeof XAmzTargetRekognitionserviceStartstreamprocessorModel)[k]
  >
}
