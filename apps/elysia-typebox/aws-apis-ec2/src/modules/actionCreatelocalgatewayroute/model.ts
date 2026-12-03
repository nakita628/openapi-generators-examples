import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatelocalgatewayrouteModel = {
  GET_CreateLocalGatewayRouteQuery: t.Object({
    DestinationCidrBlock: t.Optional(t.String()),
    LocalGatewayRouteTableId: t.String(),
    LocalGatewayVirtualInterfaceGroupId: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    NetworkInterfaceId: t.Optional(t.String()),
    DestinationPrefixListId: t.Optional(t.String()),
    Action: t.Literal('CreateLocalGatewayRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateLocalGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateLocalGatewayRouteQuery: t.Object({
    Action: t.Literal('CreateLocalGatewayRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateLocalGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatelocalgatewayrouteModel = {
  [k in keyof typeof ActionCreatelocalgatewayrouteModel]: UnwrapSchema<
    (typeof ActionCreatelocalgatewayrouteModel)[k]
  >
}
