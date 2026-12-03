import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountMovementsHandler = new Hono().get(
  '/account-movements',
  sValidator(
    'query',
    z.object({
      accountingBasis: z.enum(['ACCRUAL', 'CASH']),
      startDate: z.iso.date(),
      endDate: z.iso.date(),
      comparisonPeriodCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .exactOptional(),
      comparisonPeriodSize: z.enum(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR']).exactOptional(),
      accountIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).max(50),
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
      trackingItemIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      unassignedToTrackingCategoryIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'xero-tenant-id': z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
