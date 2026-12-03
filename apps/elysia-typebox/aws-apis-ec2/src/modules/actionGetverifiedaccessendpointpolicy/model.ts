import { t, type UnwrapSchema } from 'elysia'

export const ActionGetverifiedaccessendpointpolicyModel = {
  GET_GetVerifiedAccessEndpointPolicyQuery: t.Object({
    VerifiedAccessEndpointId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetVerifiedAccessEndpointPolicy'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetVerifiedAccessEndpointPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetVerifiedAccessEndpointPolicyQuery: t.Object({
    Action: t.Literal('GetVerifiedAccessEndpointPolicy'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetVerifiedAccessEndpointPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetverifiedaccessendpointpolicyModel = {
  [k in keyof typeof ActionGetverifiedaccessendpointpolicyModel]: UnwrapSchema<
    (typeof ActionGetverifiedaccessendpointpolicyModel)[k]
  >
}
