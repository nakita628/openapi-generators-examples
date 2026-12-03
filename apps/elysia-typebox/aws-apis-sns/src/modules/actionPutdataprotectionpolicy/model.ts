import { t, type UnwrapSchema } from 'elysia'

export const ActionPutdataprotectionpolicyModel = {
  GET_PutDataProtectionPolicyQuery: t.Object({
    ResourceArn: t.String(),
    DataProtectionPolicy: t.String(),
    Action: t.Literal('PutDataProtectionPolicy'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_PutDataProtectionPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutDataProtectionPolicyQuery: t.Object({
    Action: t.Literal('PutDataProtectionPolicy'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_PutDataProtectionPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutdataprotectionpolicyModel = {
  [k in keyof typeof ActionPutdataprotectionpolicyModel]: UnwrapSchema<
    (typeof ActionPutdataprotectionpolicyModel)[k]
  >
}
