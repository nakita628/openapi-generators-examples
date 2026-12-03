import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatelocalgatewayroutetablevirtualinterfacegroupassociationModel = {
  GET_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationQuery: t.Object({
    LocalGatewayRouteTableId: t.String(),
    LocalGatewayVirtualInterfaceGroupId: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationQuery: t.Object({
    Action: t.Literal('CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatelocalgatewayroutetablevirtualinterfacegroupassociationModel = {
  [
    k in keyof typeof ActionCreatelocalgatewayroutetablevirtualinterfacegroupassociationModel
  ]: UnwrapSchema<
    (typeof ActionCreatelocalgatewayroutetablevirtualinterfacegroupassociationModel)[k]
  >
}
