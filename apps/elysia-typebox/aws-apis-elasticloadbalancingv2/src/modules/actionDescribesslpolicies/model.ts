import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribesslpoliciesModel = {
  GET_DescribeSSLPoliciesQuery: t.Object({
    Names: t.Optional(t.Array(t.String())),
    Marker: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ minimum: 1, maximum: 400 })),
    LoadBalancerType: t.Optional(
      t.UnionEnum(['application', 'network', 'gateway'], { default: undefined }),
    ),
    Action: t.Literal('DescribeSSLPolicies'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_DescribeSSLPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeSSLPoliciesQuery: t.Object({
    Action: t.Literal('DescribeSSLPolicies'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_DescribeSSLPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribesslpoliciesModel = {
  [k in keyof typeof ActionDescribesslpoliciesModel]: UnwrapSchema<
    (typeof ActionDescribesslpoliciesModel)[k]
  >
}
