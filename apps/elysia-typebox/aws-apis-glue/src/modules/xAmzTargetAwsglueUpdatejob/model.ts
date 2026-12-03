import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueUpdatejobModel = {
  UpdateJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.UpdateJob'),
  }),
} as const

export type XAmzTargetAwsglueUpdatejobModel = {
  [k in keyof typeof XAmzTargetAwsglueUpdatejobModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueUpdatejobModel)[k]
  >
}
