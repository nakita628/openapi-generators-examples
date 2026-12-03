import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListGroupsResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListGroupsRouter = t.router({
  postXAmzTargetWorkMailServiceListGroups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OrganizationId: type(OrganizationIdSchema).and(
          type('unknown').describe(
            'The identifier for the organization under which the groups exist.',
          ),
        ),
      }),
    )
    .output(ListGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
