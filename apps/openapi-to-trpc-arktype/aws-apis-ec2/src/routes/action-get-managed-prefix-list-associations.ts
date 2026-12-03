import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetManagedPrefixListAssociationsRouter = t.router({
  getActionGetManagedPrefixListAssociations: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        PrefixListId: 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 255',
        'NextToken?': 'string',
        Action: "'GetManagedPrefixListAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetManagedPrefixListAssociations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'GetManagedPrefixListAssociations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
