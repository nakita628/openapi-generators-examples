import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  HistoryRecordsSchema,
  PaymentsSchema,
  PaymentDeleteSchema,
  PaymentSchema,
} from '../components'

export const paymentsHandler = new Hono()
  .get(
    '/Payments',
    sValidator(
      'query',
      type({
        'where?': 'string',
        'order?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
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
    '/Payments',
    sValidator(
      'query',
      type({
        'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', PaymentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Payments',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', PaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Payments/:PaymentID',
    sValidator('param', type({ PaymentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Payments/:PaymentID',
    sValidator('param', type({ PaymentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', PaymentDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Payments/:PaymentID/History',
    sValidator('param', type({ PaymentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Payments/:PaymentID/History',
    sValidator('param', type({ PaymentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
