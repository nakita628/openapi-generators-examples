import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountTransactionsHandler = new Hono().get(
  '/account-transactions',
  sValidator(
    'query',
    z.object({
      accountingBasis: z.enum(['ACCRUAL', 'CASH']).exactOptional(),
      startDate: z.iso.date().exactOptional(),
      endDate: z.iso.date().exactOptional(),
      accountIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(1).max(20),
        )
        .exactOptional(),
      class: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      systemAccountCodes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('trackingCategories')),
        )
        .exactOptional(),
      maxJournalNumber: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      token: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'xero-tenant-id': z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
