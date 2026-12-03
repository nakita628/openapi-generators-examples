import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatelocalgatewayroutetablevpcassociationModel = {
  GET_CreateLocalGatewayRouteTableVpcAssociationQuery: t.Object({
    LocalGatewayRouteTableId: t.String(),
    VpcId: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateLocalGatewayRouteTableVpcAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateLocalGatewayRouteTableVpcAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateLocalGatewayRouteTableVpcAssociationQuery: t.Object({
    Action: t.Literal('CreateLocalGatewayRouteTableVpcAssociation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateLocalGatewayRouteTableVpcAssociationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatelocalgatewayroutetablevpcassociationModel = {
  [k in keyof typeof ActionCreatelocalgatewayroutetablevpcassociationModel]: UnwrapSchema<
    (typeof ActionCreatelocalgatewayroutetablevpcassociationModel)[k]
  >
}
