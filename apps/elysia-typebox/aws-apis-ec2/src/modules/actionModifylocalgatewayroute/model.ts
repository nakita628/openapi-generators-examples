import { t, type UnwrapSchema } from 'elysia'

export const ActionModifylocalgatewayrouteModel = {
  GET_ModifyLocalGatewayRouteQuery: t.Object({
    DestinationCidrBlock: t.Optional(t.String()),
    LocalGatewayRouteTableId: t.String(),
    LocalGatewayVirtualInterfaceGroupId: t.Optional(t.String()),
    NetworkInterfaceId: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    DestinationPrefixListId: t.Optional(t.String()),
    Action: t.Literal('ModifyLocalGatewayRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyLocalGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyLocalGatewayRouteQuery: t.Object({
    Action: t.Literal('ModifyLocalGatewayRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyLocalGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifylocalgatewayrouteModel = {
  [k in keyof typeof ActionModifylocalgatewayrouteModel]: UnwrapSchema<
    (typeof ActionModifylocalgatewayrouteModel)[k]
  >
}
