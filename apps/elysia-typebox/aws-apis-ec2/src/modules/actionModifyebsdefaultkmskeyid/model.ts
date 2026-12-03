import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyebsdefaultkmskeyidModel = {
  GET_ModifyEbsDefaultKmsKeyIdQuery: t.Object({
    KmsKeyId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyEbsDefaultKmsKeyId'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyEbsDefaultKmsKeyIdHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyEbsDefaultKmsKeyIdQuery: t.Object({
    Action: t.Literal('ModifyEbsDefaultKmsKeyId'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyEbsDefaultKmsKeyIdHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyebsdefaultkmskeyidModel = {
  [k in keyof typeof ActionModifyebsdefaultkmskeyidModel]: UnwrapSchema<
    (typeof ActionModifyebsdefaultkmskeyidModel)[k]
  >
}
