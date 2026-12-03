import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LinkedTransactionsSchema, LinkedTransactionSchema } from '../components'

export const linkedTransactionsHandler = new Hono()
  .get(
    '/LinkedTransactions',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        LinkedTransactionID: z.uuid().exactOptional(),
        SourceTransactionID: z.uuid().exactOptional(),
        ContactID: z.uuid().exactOptional(),
        Status: z.string().exactOptional(),
        TargetTransactionID: z.uuid().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/LinkedTransactions',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', LinkedTransactionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LinkedTransactions/:LinkedTransactionID',
    sValidator('param', z.object({ LinkedTransactionID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LinkedTransactions/:LinkedTransactionID',
    sValidator('param', z.object({ LinkedTransactionID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', LinkedTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LinkedTransactions/:LinkedTransactionID',
    sValidator('param', z.object({ LinkedTransactionID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
