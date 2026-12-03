import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutoAcceptSharedAssociationsValueSchema,
  Igmpv2SupportValueSchema,
  StaticSourcesSupportValueSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayMulticastDomainRouter = t.router({
  getActionCreateTransitGatewayMulticastDomain: t.procedure
    .input(
      type({
        TransitGatewayId: 'string',
        'Options?': type({
          'Igmpv2Support?': type(Igmpv2SupportValueSchema).and(
            type('unknown').describe(
              'Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit gateway multicast domain.',
            ),
          ),
          'StaticSourcesSupport?': type(StaticSourcesSupportValueSchema).and(
            type('unknown').describe(
              'Specify whether to enable support for statically configuring multicast group sources for a domain.',
            ),
          ),
          'AutoAcceptSharedAssociations?': type(AutoAcceptSharedAssociationsValueSchema).and(
            type('unknown').describe(
              'Indicates whether to automatically accept cross-account subnet associations that are associated with the transit gateway multicast domain.',
            ),
          ),
        }).describe('The options for the transit gateway multicast domain.'),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateTransitGatewayMulticastDomain'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayMulticastDomain: t.procedure
    .input(type({ Action: "'CreateTransitGatewayMulticastDomain'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
