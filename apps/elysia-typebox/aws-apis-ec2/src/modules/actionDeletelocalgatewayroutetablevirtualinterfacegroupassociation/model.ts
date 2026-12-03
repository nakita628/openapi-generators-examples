import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletelocalgatewayroutetablevirtualinterfacegroupassociationModel = {
  GET_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationQuery: t.Object({
    LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationQuery: t.Object({
    Action: t.Literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletelocalgatewayroutetablevirtualinterfacegroupassociationModel = {
  [
    k in keyof typeof ActionDeletelocalgatewayroutetablevirtualinterfacegroupassociationModel
  ]: UnwrapSchema<
    (typeof ActionDeletelocalgatewayroutetablevirtualinterfacegroupassociationModel)[k]
  >
}
