import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatelocalgatewayroutetableModel = {
  GET_CreateLocalGatewayRouteTableQuery: t.Object({
    LocalGatewayId: t.String(),
    Mode: t.Optional(t.UnionEnum(['direct-vpc-routing', 'coip'], { default: undefined })),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateLocalGatewayRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateLocalGatewayRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateLocalGatewayRouteTableQuery: t.Object({
    Action: t.Literal('CreateLocalGatewayRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateLocalGatewayRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatelocalgatewayroutetableModel = {
  [k in keyof typeof ActionCreatelocalgatewayroutetableModel]: UnwrapSchema<
    (typeof ActionCreatelocalgatewayroutetableModel)[k]
  >
}
