import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribedbproxyendpointsModel = {
  GET_DescribeDBProxyEndpointsQuery: t.Object({
    DBProxyName: t.Optional(
      t.String({ pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*', minLength: 1, maxLength: 63 }),
    ),
    DBProxyEndpointName: t.Optional(
      t.String({ pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*', minLength: 1, maxLength: 63 }),
    ),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    Marker: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ minimum: 20, maximum: 100 })),
    Action: t.Literal('DescribeDBProxyEndpoints'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeDBProxyEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDBProxyEndpointsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDBProxyEndpoints'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeDBProxyEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedbproxyendpointsModel = {
  [k in keyof typeof ActionDescribedbproxyendpointsModel]: UnwrapSchema<
    (typeof ActionDescribedbproxyendpointsModel)[k]
  >
}
