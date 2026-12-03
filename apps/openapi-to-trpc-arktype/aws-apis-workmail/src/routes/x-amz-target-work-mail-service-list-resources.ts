import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListResourcesResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListResourcesRouter = t.router({
  postXAmzTargetWorkMailServiceListResources: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OrganizationId: type(OrganizationIdSchema).and(
          type('unknown').describe(
            'The identifier for the organization under which the resources exist.',
          ),
        ),
      }),
    )
    .output(ListResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
