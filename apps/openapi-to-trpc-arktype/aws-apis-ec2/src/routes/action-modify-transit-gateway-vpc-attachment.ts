import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApplianceModeSupportValueSchema,
  DnsSupportValueSchema,
  Ipv6SupportValueSchema,
  SubnetIdSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyTransitGatewayVpcAttachmentRouter = t.router({
  getActionModifyTransitGatewayVpcAttachment: t.procedure
    .input(
      type({
        TransitGatewayAttachmentId: 'string',
        'AddSubnetIds?': type(type(SubnetIdSchema).and('unknown')).array(),
        'RemoveSubnetIds?': type(type(SubnetIdSchema).and('unknown')).array(),
        'Options?': type({
          'DnsSupport?': type(DnsSupportValueSchema).and(
            type('unknown').describe(
              'Enable or disable DNS support. The default is <code>enable</code>.',
            ),
          ),
          'Ipv6Support?': type(Ipv6SupportValueSchema).and(
            type('unknown').describe(
              'Enable or disable IPv6 support. The default is <code>enable</code>.',
            ),
          ),
          'ApplianceModeSupport?': type(ApplianceModeSupportValueSchema).and(
            type('unknown').describe(
              'Enable or disable support for appliance mode. If enabled, a traffic flow between a source and destination uses the same Availability Zone for the VPC attachment for the lifetime of that flow. The default is <code>disable</code>.',
            ),
          ),
        }).describe('Describes the options for a VPC attachment.'),
        'DryRun?': 'boolean',
        Action: "'ModifyTransitGatewayVpcAttachment'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTransitGatewayVpcAttachment: t.procedure
    .input(type({ Action: "'ModifyTransitGatewayVpcAttachment'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
