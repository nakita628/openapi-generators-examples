import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EventFilterSchema } from '../components'

export const eventsHandler = new Hono()
  .post(
    '/events/paged',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator('json', EventFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/:eventId/overview', sValidator('param', type({ eventId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/events/:eventId/parameters', sValidator('param', type({ eventId: 'string' })), (c) => { throw new Error('Not implemented') })
