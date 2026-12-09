import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const financialStatementsHandler = new Hono()
  .get(
    '/FinancialStatements/BalanceSheet',
    sValidator('query', v.partial(v.object({ balanceDate: v.string() }))),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/Cashflow',
    sValidator('query', v.partial(v.object({ startDate: v.string(), endDate: v.string() }))),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/ProfitAndLoss',
    sValidator('query', v.partial(v.object({ startDate: v.string(), endDate: v.string() }))),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/TrialBalance',
    sValidator('query', v.partial(v.object({ endDate: v.string() }))),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/contacts/revenue',
    sValidator(
      'query',
      v.partial(
        v.object({
          contactIds: v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', format: 'uuid' },
                examples: [
                  ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
                ],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.metadata({
              examples: [
                ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
              ],
            }),
          ),
          includeManualJournals: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          startDate: v.string(),
          endDate: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/contacts/expense',
    sValidator(
      'query',
      v.partial(
        v.object({
          contactIds: v.pipe(
            v.pipe(
              v.unknown(),
              v.metadata({
                type: 'array',
                items: { type: 'string', format: 'uuid' },
                examples: [
                  ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
                ],
              }),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
            v.metadata({
              examples: [
                ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
              ],
            }),
          ),
          includeManualJournals: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          startDate: v.string(),
          endDate: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
