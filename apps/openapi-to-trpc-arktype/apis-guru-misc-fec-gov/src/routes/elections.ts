import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const electionsRouter = t.router({
  getElections: t.procedure
    .input(
      type({
        office: "'house' | 'senate' | 'president'",
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'district?': 'string',
        'state?': 'string',
        cycle: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_full?': 'boolean',
        'sort_nulls_last?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElectionsSearch: t.procedure
    .input(
      type({
        'office?': type("'house' | 'senate' | 'president'").array(),
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'district?': 'string[]',
        'zip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'state?': 'string[]',
        'sort_hide_null?': 'boolean',
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElectionsSummary: t.procedure
    .input(
      type({
        office: "'house' | 'senate' | 'president'",
        cycle: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'district?': 'string',
        'state?': 'string',
        api_key: 'string',
        'election_full?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
