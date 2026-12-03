import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribelocalgatewayvirtualinterfacesModel = {
  GET_DescribeLocalGatewayVirtualInterfacesQuery: t.Object({
    LocalGatewayVirtualInterfaceId: t.Optional(t.Array(t.String())),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeLocalGatewayVirtualInterfaces'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeLocalGatewayVirtualInterfacesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeLocalGatewayVirtualInterfacesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeLocalGatewayVirtualInterfaces'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeLocalGatewayVirtualInterfacesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribelocalgatewayvirtualinterfacesModel = {
  [k in keyof typeof ActionDescribelocalgatewayvirtualinterfacesModel]: UnwrapSchema<
    (typeof ActionDescribelocalgatewayvirtualinterfacesModel)[k]
  >
}
