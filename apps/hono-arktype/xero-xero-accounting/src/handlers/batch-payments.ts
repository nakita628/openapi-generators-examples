import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BatchPaymentsSchema,
  BatchPaymentDeleteSchema,
  BatchPaymentDeleteByUrlParamSchema,
  HistoryRecordsSchema,
} from '../components'

export const batchPaymentsHandler = new Hono()
  .get(
    '/BatchPayments',
    sValidator('query', type({ 'where?': 'string', 'order?': 'string' })),
    sValidator(
      'header',
      type({
        'xero-tenant-id': 'string',
        'if-modified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BatchPayments',
    sValidator(
      'query',
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', BatchPaymentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BatchPayments',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', BatchPaymentDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BatchPayments/:BatchPaymentID',
    sValidator('param', type({ BatchPaymentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BatchPayments/:BatchPaymentID',
    sValidator('param', type({ BatchPaymentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', BatchPaymentDeleteByUrlParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BatchPayments/:BatchPaymentID/History',
    sValidator('param', type({ BatchPaymentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BatchPayments/:BatchPaymentID/History',
    sValidator('param', type({ BatchPaymentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
