import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetGameliftPutscalingpolicyModel = {
  PutScalingPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('GameLift.PutScalingPolicy'),
  }),
} as const

export type XAmzTargetGameliftPutscalingpolicyModel = {
  [k in keyof typeof XAmzTargetGameliftPutscalingpolicyModel]: UnwrapSchema<
    (typeof XAmzTargetGameliftPutscalingpolicyModel)[k]
  >
}
