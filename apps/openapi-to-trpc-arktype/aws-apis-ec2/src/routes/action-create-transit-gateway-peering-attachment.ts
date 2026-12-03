import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DynamicRoutingValueSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayPeeringAttachmentRouter = t.router({
  getActionCreateTransitGatewayPeeringAttachment: t.procedure
    .input(
      type({
        TransitGatewayId: 'string',
        PeerTransitGatewayId: 'string',
        PeerAccountId: 'string',
        PeerRegion: 'string',
        'Options?': type({
          'DynamicRouting?': type(DynamicRoutingValueSchema).and(
            type('unknown').describe('Indicates whether dynamic routing is enabled or disabled.'),
          ),
        }).describe(
          'Describes whether dynamic routing is enabled or disabled for the transit gateway peering request.',
        ),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateTransitGatewayPeeringAttachment'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayPeeringAttachment: t.procedure
    .input(type({ Action: "'CreateTransitGatewayPeeringAttachment'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
