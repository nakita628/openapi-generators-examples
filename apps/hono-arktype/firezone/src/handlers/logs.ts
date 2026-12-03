import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const logsHandler = new Hono()
  .get('/logs/:log_id', sValidator('param', type({ log_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/logs',
    sValidator(
      'query',
      type({
        type: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page_cursor?': 'string',
        'begin?': 'string',
        'end?': 'string',
        'actor_id?': 'string',
        'actor_email?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
