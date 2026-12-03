import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueUpdatepartitionModel = {
  UpdatePartitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.UpdatePartition'),
  }),
} as const

export type XAmzTargetAwsglueUpdatepartitionModel = {
  [k in keyof typeof XAmzTargetAwsglueUpdatepartitionModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueUpdatepartitionModel)[k]
  >
}
