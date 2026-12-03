import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAccountsForParentResponseSchema, ParentIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListAccountsForParentRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListAccountsForParent: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ParentId: type(ParentIdSchema).and(
          type('unknown').describe(
            'The unique identifier (ID) for the parent root or organization unit (OU) whose accounts you want to list.',
          ),
        ),
      }),
    )
    .output(ListAccountsForParentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
