import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRekognitionserviceDetectmoderationlabelsModel = {
  DetectModerationLabelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('RekognitionService.DetectModerationLabels'),
  }),
} as const

export type XAmzTargetRekognitionserviceDetectmoderationlabelsModel = {
  [k in keyof typeof XAmzTargetRekognitionserviceDetectmoderationlabelsModel]: UnwrapSchema<
    (typeof XAmzTargetRekognitionserviceDetectmoderationlabelsModel)[k]
  >
}
