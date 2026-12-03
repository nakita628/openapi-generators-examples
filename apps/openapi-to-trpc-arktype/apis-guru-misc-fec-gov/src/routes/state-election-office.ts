import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const stateElectionOfficeRouter = t.router({
  getStateElectionOffice: t.procedure
    .input(
      type({
        'sort_null_only?': 'boolean',
        'sort_nulls_last?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        state: 'string',
        'sort_hide_null?': 'boolean',
        'sort?': 'string',
        api_key: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
