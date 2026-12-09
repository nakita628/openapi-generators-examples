import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bankStatementsPlusHandler = new Hono().get(
  '/BankStatementsPlus/statements',
  sValidator(
    'query',
    v.object({
      BankAccountID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FromDate: v.pipe(v.string(), v.metadata({ examples: ['2020-07-01'] })),
      ToDate: v.pipe(v.string(), v.metadata({ examples: ['2021-06-30'] })),
      SummaryOnly: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
    }),
  ),
  sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
