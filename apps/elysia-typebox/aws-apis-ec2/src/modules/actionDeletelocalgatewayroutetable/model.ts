import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletelocalgatewayroutetableModel = {
  GET_DeleteLocalGatewayRouteTableQuery: t.Object({
    LocalGatewayRouteTableId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteLocalGatewayRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteLocalGatewayRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteLocalGatewayRouteTableQuery: t.Object({
    Action: t.Literal('DeleteLocalGatewayRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteLocalGatewayRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletelocalgatewayroutetableModel = {
  [k in keyof typeof ActionDeletelocalgatewayroutetableModel]: UnwrapSchema<
    (typeof ActionDeletelocalgatewayroutetableModel)[k]
  >
}
