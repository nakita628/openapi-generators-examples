import { t, type UnwrapSchema } from 'elysia'

export const ActionGetdataprotectionpolicyModel = {
  GET_GetDataProtectionPolicyQuery: t.Object({
    ResourceArn: t.String(),
    Action: t.Literal('GetDataProtectionPolicy'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_GetDataProtectionPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetDataProtectionPolicyQuery: t.Object({
    Action: t.Literal('GetDataProtectionPolicy'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_GetDataProtectionPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetdataprotectionpolicyModel = {
  [k in keyof typeof ActionGetdataprotectionpolicyModel]: UnwrapSchema<
    (typeof ActionGetdataprotectionpolicyModel)[k]
  >
}
