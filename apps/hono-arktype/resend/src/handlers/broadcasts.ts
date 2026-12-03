import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateBroadcastOptionsSchema,
  UpdateBroadcastOptionsSchema,
  SendBroadcastOptionsSchema,
} from '../components'

export const broadcastsHandler = new Hono()
  .get(
    '/broadcasts',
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
  .post('/broadcasts', sValidator('json', CreateBroadcastOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/broadcasts/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/broadcasts/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/broadcasts/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateBroadcastOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcasts/:id/send',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SendBroadcastOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/broadcasts/:id/cancel', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post('/broadcasts/:id/duplicate', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/broadcasts/:id/recipients',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        type: "'sent' | 'delivered' | 'opened' | 'clicked' | 'bounced' | 'complained' | 'unsubscribed' | 'suppressed'",
        'email?': 'string',
        'bounce_type?': "'permanent' | 'transient' | 'undetermined'",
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
  .get(
    '/broadcasts/:id/clicked-links',
    sValidator('param', type({ id: 'string.uuid' })),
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
