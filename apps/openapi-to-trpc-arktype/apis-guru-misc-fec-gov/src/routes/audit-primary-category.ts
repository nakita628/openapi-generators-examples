import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const auditPrimaryCategoryRouter = t.router({
  getAuditPrimaryCategory: t.procedure
    .input(
      type({
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'primary_category_name?': 'string[]',
        'sort_hide_null?': 'boolean',
        api_key: 'string',
        'primary_category_id?': 'string[]',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
