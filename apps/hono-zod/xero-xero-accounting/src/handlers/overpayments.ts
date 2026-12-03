import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AllocationsSchema, HistoryRecordsSchema } from '../components'

export const overpaymentsHandler = new Hono()
  .get(
    '/Overpayments',
    sValidator(
      'query',
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        unitdp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        References: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'xero-tenant-id': z.string(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Overpayments/:OverpaymentID',
    sValidator('param', z.object({ OverpaymentID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Overpayments/:OverpaymentID/Allocations',
    sValidator('param', z.object({ OverpaymentID: z.uuid() })),
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', AllocationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Overpayments/:OverpaymentID/Allocations/:AllocationID',
    sValidator('param', z.object({ OverpaymentID: z.uuid(), AllocationID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Overpayments/:OverpaymentID/History',
    sValidator('param', z.object({ OverpaymentID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Overpayments/:OverpaymentID/History',
    sValidator('param', z.object({ OverpaymentID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
