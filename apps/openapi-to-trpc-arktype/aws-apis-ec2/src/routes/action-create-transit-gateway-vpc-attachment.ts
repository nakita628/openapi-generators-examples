import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApplianceModeSupportValueSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
  SubnetIdSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayVpcAttachmentRouter = t.router({
  getActionCreateTransitGatewayVpcAttachment: t.procedure
    .input(
      type({
        TransitGatewayId: 'string',
        VpcId: 'string',
        SubnetIds: type(type(SubnetIdSchema).and('unknown')).array(),
        'Options?': type({
          'DnsSupport?': type(DnsSupportValueSchema).and(
            type('unknown').describe(
              'Enable or disable DNS support. The default is <code>enable</code>.',
            ),
          ),
          'Ipv6Support?': type(Ipv6SupportValueSchema).and(
            type('unknown').describe(
              'Enable or disable IPv6 support. The default is <code>disable</code>.',
            ),
          ),
          'ApplianceModeSupport?': type(ApplianceModeSupportValueSchema).and(
            type('unknown').describe(
              'Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow. The default is <code>disable</code>.',
            ),
          ),
        }).describe('Describes the options for a VPC attachment.'),
        'TagSpecifications?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateTransitGatewayVpcAttachment'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayVpcAttachment: t.procedure
    .input(type({ Action: "'CreateTransitGatewayVpcAttachment'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
