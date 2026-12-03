import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeegressonlyinternetgatewaysModel = {
  GET_DescribeEgressOnlyInternetGatewaysQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    EgressOnlyInternetGatewayId: t.Optional(t.Array(t.String())),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 255 })),
    NextToken: t.Optional(t.String()),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Action: t.Literal('DescribeEgressOnlyInternetGateways'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeEgressOnlyInternetGatewaysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeEgressOnlyInternetGatewaysQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeEgressOnlyInternetGateways'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeEgressOnlyInternetGatewaysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeegressonlyinternetgatewaysModel = {
  [k in keyof typeof ActionDescribeegressonlyinternetgatewaysModel]: UnwrapSchema<
    (typeof ActionDescribeegressonlyinternetgatewaysModel)[k]
  >
}
