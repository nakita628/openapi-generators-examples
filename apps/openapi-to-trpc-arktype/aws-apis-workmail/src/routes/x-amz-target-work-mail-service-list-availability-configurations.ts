import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAvailabilityConfigurationsResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListAvailabilityConfigurationsRouter = t.router({
  postXAmzTargetWorkMailServiceListAvailabilityConfigurations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OrganizationId: type(OrganizationIdSchema).and(
          type('unknown').describe(
            "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
          ),
        ),
      }),
    )
    .output(ListAvailabilityConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
