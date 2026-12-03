import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const queuesHandler = new Hono()
  .get('/queues/:queue_name', sValidator('param', type({ queue_name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/queues/:queue_name/calls',
    sValidator('param', type({ queue_name: 'string' })),
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:queue_name/calls/:call_control_id',
    sValidator('param', type({ queue_name: 'string', call_control_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
