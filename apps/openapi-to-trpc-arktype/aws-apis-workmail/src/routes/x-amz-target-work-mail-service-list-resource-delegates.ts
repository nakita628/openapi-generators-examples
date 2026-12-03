import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListResourceDelegatesResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListResourceDelegatesRouter = t.router({
  postXAmzTargetWorkMailServiceListResourceDelegates: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        OrganizationId: type(OrganizationIdSchema).and(
          type('unknown').describe(
            'The identifier for the organization that contains the resource for which delegates are listed.',
          ),
        ),
        ResourceId: type(WorkMailIdentifierSchema).and(
          type('unknown').describe('The identifier for the resource whose delegates are listed.'),
        ),
      }),
    )
    .output(ListResourceDelegatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
