import { t, type UnwrapSchema } from 'elysia'

export const ActionResetebsdefaultkmskeyidModel = {
  GET_ResetEbsDefaultKmsKeyIdQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ResetEbsDefaultKmsKeyId'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ResetEbsDefaultKmsKeyIdHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResetEbsDefaultKmsKeyIdQuery: t.Object({
    Action: t.Literal('ResetEbsDefaultKmsKeyId'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ResetEbsDefaultKmsKeyIdHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResetebsdefaultkmskeyidModel = {
  [k in keyof typeof ActionResetebsdefaultkmskeyidModel]: UnwrapSchema<
    (typeof ActionResetebsdefaultkmskeyidModel)[k]
  >
}
