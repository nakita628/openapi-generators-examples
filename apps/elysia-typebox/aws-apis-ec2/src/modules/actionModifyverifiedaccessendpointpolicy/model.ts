import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyverifiedaccessendpointpolicyModel = {
  GET_ModifyVerifiedAccessEndpointPolicyQuery: t.Object({
    VerifiedAccessEndpointId: t.String(),
    PolicyEnabled: t.Boolean(),
    PolicyDocument: t.Optional(t.String()),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyVerifiedAccessEndpointPolicy'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVerifiedAccessEndpointPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVerifiedAccessEndpointPolicyQuery: t.Object({
    Action: t.Literal('ModifyVerifiedAccessEndpointPolicy'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVerifiedAccessEndpointPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyverifiedaccessendpointpolicyModel = {
  [k in keyof typeof ActionModifyverifiedaccessendpointpolicyModel]: UnwrapSchema<
    (typeof ActionModifyverifiedaccessendpointpolicyModel)[k]
  >
}
