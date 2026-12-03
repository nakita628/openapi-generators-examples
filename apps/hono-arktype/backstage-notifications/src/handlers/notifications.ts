import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  NotificationSeveritySchema,
  NotificationSendOptionsSchema,
  UpdateNotificationsRequestSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderField?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'One or more "field,direction" pairs, given as a single string or an array of strings.',
          ),
        'topic?': 'string',
        'search?': 'string',
        'read?': "'true' | 'false'",
        'saved?': "'true' | 'false'",
        'createdAfter?': 'string',
        'minimumSeverity?': NotificationSeveritySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notifications', sValidator('json', NotificationSendOptionsSchema), (c) => { throw new Error('Not implemented') })
  .post('/notifications/update', sValidator('json', UpdateNotificationsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/notifications/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
