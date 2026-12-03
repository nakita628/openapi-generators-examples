import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRekognitionserviceGetsegmentdetectionModel = {
  GetSegmentDetectionQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetSegmentDetectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('RekognitionService.GetSegmentDetection'),
  }),
} as const

export type XAmzTargetRekognitionserviceGetsegmentdetectionModel = {
  [k in keyof typeof XAmzTargetRekognitionserviceGetsegmentdetectionModel]: UnwrapSchema<
    (typeof XAmzTargetRekognitionserviceGetsegmentdetectionModel)[k]
  >
}
