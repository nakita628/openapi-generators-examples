import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociateroutetableModel = {
  GET_AssociateRouteTableQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    RouteTableId: t.String(),
    SubnetId: t.Optional(t.String()),
    GatewayId: t.Optional(t.String()),
    Action: t.Literal('AssociateRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateRouteTableQuery: t.Object({
    Action: t.Literal('AssociateRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociateroutetableModel = {
  [k in keyof typeof ActionAssociateroutetableModel]: UnwrapSchema<
    (typeof ActionAssociateroutetableModel)[k]
  >
}
