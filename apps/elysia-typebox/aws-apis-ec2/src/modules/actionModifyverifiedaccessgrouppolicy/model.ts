import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyverifiedaccessgrouppolicyModel = {
  GET_ModifyVerifiedAccessGroupPolicyQuery: t.Object({
    VerifiedAccessGroupId: t.String(),
    PolicyEnabled: t.Boolean(),
    PolicyDocument: t.Optional(t.String()),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyVerifiedAccessGroupPolicy'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVerifiedAccessGroupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVerifiedAccessGroupPolicyQuery: t.Object({
    Action: t.Literal('ModifyVerifiedAccessGroupPolicy'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVerifiedAccessGroupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyverifiedaccessgrouppolicyModel = {
  [k in keyof typeof ActionModifyverifiedaccessgrouppolicyModel]: UnwrapSchema<
    (typeof ActionModifyverifiedaccessgrouppolicyModel)[k]
  >
}
