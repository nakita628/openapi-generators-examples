import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutoAcceptSharedAttachmentsValueSchema,
  DefaultRouteTableAssociationValueSchema,
  DefaultRouteTablePropagationValueSchema,
  DnsSupportValueSchema,
  LongSchema,
  TransitGatewayCidrBlockStringListSchema,
  TransitGatewayRouteTableIdSchema,
  VpnEcmpSupportValueSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyTransitGatewayRouter = t.router({
  getActionModifyTransitGateway: t.procedure
    .input(
      type({
        TransitGatewayId: 'string',
        'Description?': 'string',
        'Options?': type({
          'AddTransitGatewayCidrBlocks?': type(TransitGatewayCidrBlockStringListSchema).and(
            type('unknown').describe(
              'Adds IPv4 or IPv6 CIDR blocks for the transit gateway. Must be a size /24 CIDR block or larger for IPv4, or a size /64 CIDR block or larger for IPv6.',
            ),
          ),
          'RemoveTransitGatewayCidrBlocks?': type(TransitGatewayCidrBlockStringListSchema).and(
            type('unknown').describe('Removes CIDR blocks for the transit gateway.'),
          ),
          'VpnEcmpSupport?': type(VpnEcmpSupportValueSchema).and(
            type('unknown').describe('Enable or disable Equal Cost Multipath Protocol support.'),
          ),
          'DnsSupport?': type(DnsSupportValueSchema).and(
            type('unknown').describe('Enable or disable DNS support.'),
          ),
          'AutoAcceptSharedAttachments?': type(AutoAcceptSharedAttachmentsValueSchema).and(
            type('unknown').describe(
              'Enable or disable automatic acceptance of attachment requests.',
            ),
          ),
          'DefaultRouteTableAssociation?': type(DefaultRouteTableAssociationValueSchema).and(
            type('unknown').describe(
              'Enable or disable automatic association with the default association route table.',
            ),
          ),
          'AssociationDefaultRouteTableId?': type(TransitGatewayRouteTableIdSchema).and(
            type('unknown').describe('The ID of the default association route table.'),
          ),
          'DefaultRouteTablePropagation?': type(DefaultRouteTablePropagationValueSchema).and(
            type('unknown').describe(
              'Enable or disable automatic propagation of routes to the default propagation route table.',
            ),
          ),
          'PropagationDefaultRouteTableId?': type(TransitGatewayRouteTableIdSchema).and(
            type('unknown').describe('The ID of the default propagation route table.'),
          ),
          'AmazonSideAsn?': type(LongSchema).and(
            type('unknown').describe(
              '<p>A private Autonomous System Number (ASN) for the Amazon side of a BGP session. The range is 64512 to 65534 for 16-bit ASNs and 4200000000 to 4294967294 for 32-bit ASNs.</p> <p>The modify ASN operation is not allowed on a transit gateway with active BGP sessions. You must first delete all transit gateway attachments that have BGP configured prior to modifying the ASN on the transit gateway.</p>',
            ),
          ),
        }).describe('The transit gateway options.'),
        'DryRun?': 'boolean',
        Action: "'ModifyTransitGateway'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTransitGateway: t.procedure
    .input(type({ Action: "'ModifyTransitGateway'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
