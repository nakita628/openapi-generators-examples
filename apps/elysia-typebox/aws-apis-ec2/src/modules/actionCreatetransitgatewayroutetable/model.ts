import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatetransitgatewayroutetableModel = {
  GET_CreateTransitGatewayRouteTableQuery: t.Object({
    TransitGatewayId: t.String(),
    TagSpecifications: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateTransitGatewayRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTransitGatewayRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTransitGatewayRouteTableQuery: t.Object({
    Action: t.Literal('CreateTransitGatewayRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTransitGatewayRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetransitgatewayroutetableModel = {
  [k in keyof typeof ActionCreatetransitgatewayroutetableModel]: UnwrapSchema<
    (typeof ActionCreatetransitgatewayroutetableModel)[k]
  >
}
