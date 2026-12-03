import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BatchPaymentsSchema,
  BatchPaymentDeleteSchema,
  BatchPaymentDeleteByUrlParamSchema,
  HistoryRecordsSchema,
} from '../components'

export const batchPaymentsHandler = new Hono()
  .get(
    '/BatchPayments',
    sValidator(
      'query',
      z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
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
  .put(
    '/BatchPayments',
    sValidator(
      'query',
      z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', BatchPaymentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BatchPayments',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', BatchPaymentDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BatchPayments/:BatchPaymentID',
    sValidator('param', z.object({ BatchPaymentID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BatchPayments/:BatchPaymentID',
    sValidator('param', z.object({ BatchPaymentID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', BatchPaymentDeleteByUrlParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BatchPayments/:BatchPaymentID/History',
    sValidator('param', z.object({ BatchPaymentID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BatchPayments/:BatchPaymentID/History',
    sValidator('param', z.object({ BatchPaymentID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
