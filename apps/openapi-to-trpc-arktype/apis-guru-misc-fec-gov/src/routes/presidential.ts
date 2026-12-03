import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const presidentialRouter = t.router({
  getPresidentialContributionsByCandidate: t.procedure
    .input(
      type({
        'contributor_state?': 'string[]',
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialContributionsBySize: t.procedure
    .input(
      type({
        'candidate_id?': 'string[]',
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        api_key: 'string',
        'size?': type('0 | 200 | 500 | 1000 | 2000').array(),
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialContributionsByState: t.procedure
    .input(
      type({
        'candidate_id?': 'string[]',
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialCoverageEndDate: t.procedure
    .input(
      type({
        'candidate_id?': 'string[]',
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialFinancialSummary: t.procedure
    .input(
      type({
        'candidate_id?': 'string[]',
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
