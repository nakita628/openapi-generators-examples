import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeManagedPrefixListsRouter = t.router({
  getActionDescribeManagedPrefixLists: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'NextToken?': 'string',
        'PrefixListId?': type(type(StringSchema).and('unknown')).array(),
        Action: "'DescribeManagedPrefixLists'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeManagedPrefixLists: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeManagedPrefixLists'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
