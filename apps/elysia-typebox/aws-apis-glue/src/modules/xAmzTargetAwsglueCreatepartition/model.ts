import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueCreatepartitionModel = {
  CreatePartitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.CreatePartition'),
  }),
} as const

export type XAmzTargetAwsglueCreatepartitionModel = {
  [k in keyof typeof XAmzTargetAwsglueCreatepartitionModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueCreatepartitionModel)[k]
  >
}
