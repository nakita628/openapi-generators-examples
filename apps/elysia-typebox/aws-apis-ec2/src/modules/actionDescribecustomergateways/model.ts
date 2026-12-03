import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribecustomergatewaysModel = {
  GET_DescribeCustomerGatewaysQuery: t.Object({
    CustomerGatewayId: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeCustomerGateways'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeCustomerGatewaysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeCustomerGatewaysQuery: t.Object({
    Action: t.Literal('DescribeCustomerGateways'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeCustomerGatewaysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribecustomergatewaysModel = {
  [k in keyof typeof ActionDescribecustomergatewaysModel]: UnwrapSchema<
    (typeof ActionDescribecustomergatewaysModel)[k]
  >
}
