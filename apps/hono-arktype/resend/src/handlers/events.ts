import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateEventRequestSchema,
  UpdateEventRequestSchema,
  SendEventRequestSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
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
  .post('/events', sValidator('json', CreateEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/events/send', sValidator('json', SendEventRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/events/:identifier', sValidator('param', type({ identifier: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/events/:identifier', sValidator('param', type({ identifier: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/events/:identifier',
    sValidator('param', type({ identifier: 'string' })),
    sValidator('json', UpdateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
