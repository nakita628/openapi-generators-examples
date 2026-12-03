import { t, type UnwrapSchema } from 'elysia'

export const ActionReplacerouteModel = {
  GET_ReplaceRouteQuery: t.Object({
    DestinationCidrBlock: t.Optional(t.String()),
    DestinationIpv6CidrBlock: t.Optional(t.String()),
    DestinationPrefixListId: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    VpcEndpointId: t.Optional(t.String()),
    EgressOnlyInternetGatewayId: t.Optional(t.String()),
    GatewayId: t.Optional(t.String()),
    InstanceId: t.Optional(t.String()),
    LocalTarget: t.Optional(t.Boolean()),
    NatGatewayId: t.Optional(t.String()),
    TransitGatewayId: t.Optional(t.String()),
    LocalGatewayId: t.Optional(t.String()),
    CarrierGatewayId: t.Optional(t.String()),
    NetworkInterfaceId: t.Optional(t.String()),
    RouteTableId: t.String(),
    VpcPeeringConnectionId: t.Optional(t.String()),
    CoreNetworkArn: t.Optional(t.String()),
    Action: t.Literal('ReplaceRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ReplaceRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReplaceRouteQuery: t.Object({
    Action: t.Literal('ReplaceRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ReplaceRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReplacerouteModel = {
  [k in keyof typeof ActionReplacerouteModel]: UnwrapSchema<(typeof ActionReplacerouteModel)[k]>
}
