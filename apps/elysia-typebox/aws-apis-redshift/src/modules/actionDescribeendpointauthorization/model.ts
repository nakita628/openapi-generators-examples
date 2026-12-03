import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeendpointauthorizationModel = {
  GET_DescribeEndpointAuthorizationQuery: t.Object({
    ClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    Account: t.Optional(t.String({ maxLength: 2147483647 })),
    Grantee: t.Optional(t.Boolean()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('DescribeEndpointAuthorization'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeEndpointAuthorizationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeEndpointAuthorizationQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeEndpointAuthorization'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeEndpointAuthorizationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeendpointauthorizationModel = {
  [k in keyof typeof ActionDescribeendpointauthorizationModel]: UnwrapSchema<
    (typeof ActionDescribeendpointauthorizationModel)[k]
  >
}
