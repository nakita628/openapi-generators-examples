import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueCreatetableModel = {
  CreateTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.CreateTable'),
  }),
} as const

export type XAmzTargetAwsglueCreatetableModel = {
  [k in keyof typeof XAmzTargetAwsglueCreatetableModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueCreatetableModel)[k]
  >
}
