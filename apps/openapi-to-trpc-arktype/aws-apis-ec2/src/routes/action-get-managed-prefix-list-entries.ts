import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetManagedPrefixListEntriesRouter = t.router({
  getActionGetManagedPrefixListEntries: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        PrefixListId: 'string',
        'TargetVersion?': 'number.integer',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'NextToken?': 'string',
        Action: "'GetManagedPrefixListEntries'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetManagedPrefixListEntries: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'GetManagedPrefixListEntries'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
