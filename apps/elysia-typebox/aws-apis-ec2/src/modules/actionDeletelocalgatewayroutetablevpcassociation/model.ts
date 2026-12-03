import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletelocalgatewayroutetablevpcassociationModel = {
  GET_DeleteLocalGatewayRouteTableVpcAssociationQuery: t.Object({
    LocalGatewayRouteTableVpcAssociationId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteLocalGatewayRouteTableVpcAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteLocalGatewayRouteTableVpcAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteLocalGatewayRouteTableVpcAssociationQuery: t.Object({
    Action: t.Literal('DeleteLocalGatewayRouteTableVpcAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteLocalGatewayRouteTableVpcAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletelocalgatewayroutetablevpcassociationModel = {
  [k in keyof typeof ActionDeletelocalgatewayroutetablevpcassociationModel]: UnwrapSchema<
    (typeof ActionDeletelocalgatewayroutetablevpcassociationModel)[k]
  >
}
