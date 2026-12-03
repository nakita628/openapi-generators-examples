import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  StringSchema,
  TagSpecificationSchema,
  TransitGatewayAttachmentIdSchema,
  TunnelInsideIpVersionSchema,
  VpnTunnelOptionsSpecificationsListSchema,
} from '../../components/schemas'

export const ActionCreatevpnconnectionModel = {
  GET_CreateVpnConnectionQuery: t.Object({
    CustomerGatewayId: t.String(),
    Type: t.String(),
    VpnGatewayId: t.Optional(t.String()),
    TransitGatewayId: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Options: t.Optional(
      t.ObjectString(
        {
          EnableAcceleration: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          StaticRoutesOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          TunnelInsideIpVersion: t.Optional(
            t.Intersect([TunnelInsideIpVersionSchema, t.Unknown()]),
          ),
          TunnelOptions: t.Optional(
            t.Intersect([VpnTunnelOptionsSpecificationsListSchema, t.Unknown()]),
          ),
          LocalIpv4NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          RemoteIpv4NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          LocalIpv6NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          RemoteIpv6NetworkCidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          OutsideIpAddressType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          TransportTransitGatewayAttachmentId: t.Optional(
            t.Intersect([TransitGatewayAttachmentIdSchema, t.Unknown()]),
          ),
        },
        { description: 'Describes VPN connection options.' },
      ),
    ),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    Action: t.Literal('CreateVpnConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVpnConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVpnConnectionQuery: t.Object({
    Action: t.Literal('CreateVpnConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVpnConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatevpnconnectionModel = {
  [k in keyof typeof ActionCreatevpnconnectionModel]: UnwrapSchema<
    (typeof ActionCreatevpnconnectionModel)[k]
  >
}
