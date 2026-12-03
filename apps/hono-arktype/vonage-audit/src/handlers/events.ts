import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EventTypesSchema } from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      type({
        'event_type?': EventTypesSchema,
        'date_from?': 'string',
        'date_to?': 'string',
        'search_text?': 'string',
        'page?': 'string',
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/events', (c) => { throw new Error('Not implemented') })
  .get('/events/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
