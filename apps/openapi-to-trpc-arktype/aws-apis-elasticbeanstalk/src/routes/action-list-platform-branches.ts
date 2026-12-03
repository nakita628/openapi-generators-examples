import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListPlatformBranchesRouter = t.router({
  getActionListPlatformBranches: t.procedure
    .input(
      type({
        'Filters?': type(SearchFilterSchema).array(),
        'MaxRecords?': 'number.integer >= 1',
        'NextToken?': 'string',
        Action: "'ListPlatformBranches'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPlatformBranches: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'ListPlatformBranches'",
        Version: "'2010-12-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
