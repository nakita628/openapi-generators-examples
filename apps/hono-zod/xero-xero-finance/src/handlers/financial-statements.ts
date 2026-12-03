import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const financialStatementsHandler = new Hono()
  .get(
    '/FinancialStatements/BalanceSheet',
    sValidator('query', z.object({ balanceDate: z.string().exactOptional() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/Cashflow',
    sValidator(
      'query',
      z.object({ startDate: z.string().exactOptional(), endDate: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/ProfitAndLoss',
    sValidator(
      'query',
      z.object({ startDate: z.string().exactOptional(), endDate: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/TrialBalance',
    sValidator('query', z.object({ endDate: z.string().exactOptional() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/contacts/revenue',
    sValidator(
      'query',
      z.object({
        contactIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({
            examples: [
              ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
            ],
          })
          .exactOptional(),
        includeManualJournals: z.stringbool().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FinancialStatements/contacts/expense',
    sValidator(
      'query',
      z.object({
        contactIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({
            examples: [
              ['00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000'],
            ],
          })
          .exactOptional(),
        includeManualJournals: z.stringbool().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
