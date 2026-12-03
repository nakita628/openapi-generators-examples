import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const auditCaseRouter = t.router({
  getAuditCase: t.procedure
    .input(
      type({
        'audit_case_id?': 'string[]',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sub_category_id?': 'string',
        'sort_nulls_last?': 'boolean',
        'sort_hide_null?': 'boolean',
        'min_election_cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'audit_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'q?': 'string[]',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_election_cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'candidate_id?': 'string[]',
        'committee_type?': 'string[]',
        'qq?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'committee_id?': 'string[]',
        api_key: 'string',
        'committee_designation?': 'string',
        'primary_category_id?': 'string',
        'sort_null_only?': 'boolean',
        'sort?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
