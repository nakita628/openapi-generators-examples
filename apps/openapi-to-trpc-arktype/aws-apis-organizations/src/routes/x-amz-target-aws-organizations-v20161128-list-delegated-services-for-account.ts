import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountIdSchema, ListDelegatedServicesForAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccount: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AccountId: type(AccountIdSchema).and(
          type('unknown').describe(
            'The account ID number of a delegated administrator account in the organization.',
          ),
        ),
      }),
    )
    .output(ListDelegatedServicesForAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
