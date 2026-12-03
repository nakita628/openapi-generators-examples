import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SendEmailRequestSchema, ShareEmailOptionsSchema } from '../components'

export const emailsHandler = new Hono()
  .get(
    '/emails',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails',
    sValidator(
      'header',
      type({
        'idempotency-key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    sValidator('json', SendEmailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/emails/:email_id', sValidator('param', type({ email_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch('/emails/:email_id', sValidator('param', type({ email_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/emails/:email_id/cancel', sValidator('param', type({ email_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/emails/:email_id/share',
    sValidator('param', type({ email_id: 'string' })),
    sValidator('json', ShareEmailOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/batch',
    sValidator(
      'header',
      type({
        'idempotency-key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    sValidator('json', type(SendEmailRequestSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:email_id/attachments',
    sValidator('param', type({ email_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': 'string.uuid',
        'before?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:email_id/attachments/:attachment_id',
    sValidator('param', type({ email_id: 'string.uuid', attachment_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': 'string.uuid',
        'before?': 'string.uuid',
        'to?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 20')),
        ),
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id',
    sValidator('param', type({ email_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id/attachments',
    sValidator('param', type({ email_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': 'string.uuid',
        'before?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/receiving/:email_id/attachments/:attachment_id',
    sValidator('param', type({ email_id: 'string.uuid', attachment_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/metrics',
    sValidator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'timezone?': 'string',
        'granularity?': "'hourly' | 'daily' | 'weekly' | 'monthly'",
        'metrics?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'received',
              'delivered',
              'complained',
              'suppressed',
              'bounced',
              'bounced_transient',
              'bounced_permanent',
              'bounced_undetermined',
              'opened',
              'clicked',
              'unsubscribed',
              'delivery_delayed',
              'failed',
              'sent',
              'unique_opened',
              'unique_clicked',
              'delivery_rate',
              'open_rate',
              'click_rate',
              'bounce_rate',
              'complaint_rate',
              'unsubscribe_rate',
            ),
          ).array(),
        ),
        'dimensions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'period' | 'domain' | 'email' | 'broadcast'").array(),
        ),
        'domain_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'email_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'broadcast_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
