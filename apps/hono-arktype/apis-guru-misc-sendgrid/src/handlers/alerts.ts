import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    sValidator('header', type({ 'authorization?': 'string', 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts',
    sValidator('header', type({ 'authorization?': 'string', 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        email_to: type('string.email | null').describe(
          'The email address the alert will be sent to.\nExample: test@example.com',
        ),
        'frequency?': type('string').describe(
          'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
        ),
        'percentage?': type('number.integer').describe(
          'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
        ),
        type: type("'stats_notification' | 'usage_limit'").describe(
          'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alert_id',
    sValidator(
      'param',
      type({
        alert_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'authorization?': 'string', 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/alerts/:alert_id',
    sValidator(
      'param',
      type({
        alert_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/alerts/:alert_id',
    sValidator(
      'param',
      type({
        alert_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'email_to?': type('string').describe(
          'The new email address you want your alert to be sent to.\nExample: test@example.com',
        ),
        'frequency?': type('string').describe(
          'The new frequency at which to send the stats_notification alert.\nExample: monthly',
        ),
        'percentage?': type('number.integer').describe(
          'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
