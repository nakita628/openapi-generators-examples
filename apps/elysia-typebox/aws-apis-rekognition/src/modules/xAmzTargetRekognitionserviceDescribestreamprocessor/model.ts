import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRekognitionserviceDescribestreamprocessorModel = {
  DescribeStreamProcessorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('RekognitionService.DescribeStreamProcessor'),
  }),
} as const

export type XAmzTargetRekognitionserviceDescribestreamprocessorModel = {
  [k in keyof typeof XAmzTargetRekognitionserviceDescribestreamprocessorModel]: UnwrapSchema<
    (typeof XAmzTargetRekognitionserviceDescribestreamprocessorModel)[k]
  >
}
