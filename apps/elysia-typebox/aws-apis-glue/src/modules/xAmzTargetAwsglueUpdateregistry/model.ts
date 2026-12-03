import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueUpdateregistryModel = {
  UpdateRegistryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.UpdateRegistry'),
  }),
} as const

export type XAmzTargetAwsglueUpdateregistryModel = {
  [k in keyof typeof XAmzTargetAwsglueUpdateregistryModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueUpdateregistryModel)[k]
  >
}
