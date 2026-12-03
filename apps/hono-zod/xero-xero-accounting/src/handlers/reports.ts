import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reportsHandler = new Hono()
  .get(
    '/Reports/TenNinetyNine',
    sValidator('query', z.object({ reportYear: z.string().exactOptional() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Reports/AgedPayablesByContact',
    sValidator(
      'query',
      z.object({
        contactId: z.uuid(),
        date: z.iso.date().exactOptional(),
        fromDate: z.iso.date().exactOptional(),
        toDate: z.iso.date().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Reports/AgedReceivablesByContact',
    sValidator(
      'query',
      z.object({
        contactId: z.uuid(),
        date: z.iso.date().exactOptional(),
        fromDate: z.iso.date().exactOptional(),
        toDate: z.iso.date().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Reports/BalanceSheet',
    sValidator(
      'query',
      z.object({
        date: z.iso.date().exactOptional(),
        periods: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timeframe: z.enum(['MONTH', 'QUARTER', 'YEAR']).exactOptional(),
        trackingOptionID1: z.string().exactOptional(),
        trackingOptionID2: z.string().exactOptional(),
        standardLayout: z.stringbool().exactOptional(),
        paymentsOnly: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Reports/BankSummary',
    sValidator(
      'query',
      z.object({ fromDate: z.iso.date().exactOptional(), toDate: z.iso.date().exactOptional() }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Reports/:ReportID',
    sValidator('param', z.object({ ReportID: z.string() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Reports/BudgetSummary',
    sValidator(
      'query',
      z.object({
        date: z.iso.date().exactOptional(),
        periods: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timeframe: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Reports/ExecutiveSummary',
    sValidator('query', z.object({ date: z.iso.date().exactOptional() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Reports', sValidator('header', z.object({ 'xero-tenant-id': z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Reports/ProfitAndLoss',
    sValidator(
      'query',
      z.object({
        fromDate: z.iso.date().exactOptional(),
        toDate: z.iso.date().exactOptional(),
        periods: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timeframe: z.enum(['MONTH', 'QUARTER', 'YEAR']).exactOptional(),
        trackingCategoryID: z.string().exactOptional(),
        trackingCategoryID2: z.string().exactOptional(),
        trackingOptionID: z.string().exactOptional(),
        trackingOptionID2: z.string().exactOptional(),
        standardLayout: z.stringbool().exactOptional(),
        paymentsOnly: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Reports/TrialBalance',
    sValidator(
      'query',
      z.object({
        date: z.iso.date().exactOptional(),
        paymentsOnly: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
