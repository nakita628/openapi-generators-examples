import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  StringSchema,
  TagSpecificationSchema,
  TransitGatewayAttachmentIdSchema,
  TunnelInsideIpVersionSchema,
  VpnTunnelOptionsSpecificationsListSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateVpnConnectionRouter = t.router({
  getActionCreateVpnConnection: t.procedure
    .input(
      type({
        CustomerGatewayId: 'string',
        Type: 'string',
        'VpnGatewayId?': 'string',
        'TransitGatewayId?': 'string',
        'DryRun?': 'boolean',
        'Options?': type({
          'EnableAcceleration?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Indicate whether to enable acceleration for the VPN connection.</p> <p>Default: <code>false</code> </p>',
            ),
          ),
          'StaticRoutesOnly?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Indicate whether the VPN connection uses static routes only. If you are creating a VPN connection for a device that does not support BGP, you must specify <code>true</code>. Use <a>CreateVpnConnectionRoute</a> to create a static route.</p> <p>Default: <code>false</code> </p>',
            ),
          ),
          'TunnelInsideIpVersion?': type(TunnelInsideIpVersionSchema).and(
            type('unknown').describe(
              '<p>Indicate whether the VPN tunnels process IPv4 or IPv6 traffic.</p> <p>Default: <code>ipv4</code> </p>',
            ),
          ),
          'TunnelOptions?': type(VpnTunnelOptionsSpecificationsListSchema).and(
            type('unknown').describe('The tunnel options for the VPN connection.'),
          ),
          'LocalIpv4NetworkCidr?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
            ),
          ),
          'RemoteIpv4NetworkCidr?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The IPv4 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
            ),
          ),
          'LocalIpv6NetworkCidr?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
            ),
          ),
          'RemoteIpv6NetworkCidr?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The IPv6 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
            ),
          ),
          'OutsideIpAddressType?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The type of IPv4 address assigned to the outside interface of the customer gateway device.</p> <p>Valid values: <code>PrivateIpv4</code> | <code>PublicIpv4</code> </p> <p>Default: <code>PublicIpv4</code> </p>',
            ),
          ),
          'TransportTransitGatewayAttachmentId?': type(TransitGatewayAttachmentIdSchema).and(
            type('unknown').describe(
              '<p>The transit gateway attachment ID to use for the VPN tunnel.</p> <p>Required if <code>OutsideIpAddressType</code> is set to <code>PrivateIpv4</code>.</p>',
            ),
          ),
        }).describe('Describes VPN connection options.'),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateVpnConnection'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpnConnection: t.procedure
    .input(type({ Action: "'CreateVpnConnection'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
