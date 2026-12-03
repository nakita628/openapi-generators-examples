import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutoAcceptSharedAttachmentsValueSchema,
  DefaultRouteTableAssociationValueSchema,
  DefaultRouteTablePropagationValueSchema,
  DnsSupportValueSchema,
  LongSchema,
  MulticastSupportValueSchema,
  TagSpecificationSchema,
  TransitGatewayCidrBlockStringListSchema,
  VpnEcmpSupportValueSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayRouter = t.router({
  getActionCreateTransitGateway: t.procedure
    .input(
      type({
        'Description?': 'string',
        'Options?': type({
          'AmazonSideAsn?': type(LongSchema).and(
            type('unknown').describe(
              'A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs. The default is <code>64512</code>.',
            ),
          ),
          'AutoAcceptSharedAttachments?': type(AutoAcceptSharedAttachmentsValueSchema).and(
            type('unknown').describe(
              'Enable or disable automatic acceptance of attachment requests. Disabled by default.',
            ),
          ),
          'DefaultRouteTableAssociation?': type(DefaultRouteTableAssociationValueSchema).and(
            type('unknown').describe(
              'Enable or disable automatic association with the default association route table. Enabled by default.',
            ),
          ),
          'DefaultRouteTablePropagation?': type(DefaultRouteTablePropagationValueSchema).and(
            type('unknown').describe(
              'Enable or disable automatic propagation of routes to the default propagation route table. Enabled by default.',
            ),
          ),
          'VpnEcmpSupport?': type(VpnEcmpSupportValueSchema).and(
            type('unknown').describe(
              'Enable or disable Equal Cost Multipath Protocol support. Enabled by default.',
            ),
          ),
          'DnsSupport?': type(DnsSupportValueSchema).and(
            type('unknown').describe('Enable or disable DNS support. Enabled by default.'),
          ),
          'MulticastSupport?': type(MulticastSupportValueSchema).and(
            type('unknown').describe(
              'Indicates whether multicast is enabled on the transit gateway',
            ),
          ),
          'TransitGatewayCidrBlocks?': type(TransitGatewayCidrBlockStringListSchema).and(
            type('unknown').describe(
              'One or more IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
            ),
          ),
        }).describe('Describes the options for a transit gateway.'),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateTransitGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGateway: t.procedure
    .input(type({ Action: "'CreateTransitGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
