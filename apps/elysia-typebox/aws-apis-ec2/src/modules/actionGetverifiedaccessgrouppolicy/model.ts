import { t, type UnwrapSchema } from 'elysia'

export const ActionGetverifiedaccessgrouppolicyModel = {
  GET_GetVerifiedAccessGroupPolicyQuery: t.Object({
    VerifiedAccessGroupId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetVerifiedAccessGroupPolicy'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetVerifiedAccessGroupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetVerifiedAccessGroupPolicyQuery: t.Object({
    Action: t.Literal('GetVerifiedAccessGroupPolicy'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetVerifiedAccessGroupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetverifiedaccessgrouppolicyModel = {
  [k in keyof typeof ActionGetverifiedaccessgrouppolicyModel]: UnwrapSchema<
    (typeof ActionGetverifiedaccessgrouppolicyModel)[k]
  >
}
