import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventsHandler = new Hono()
  .get(
    '/events/data_series',
    sValidator(
      'query',
      type({
        'event?': 'string',
        'length?': 'string',
        'unit?': 'string',
        'ending_at?': 'string',
        'app_id?': 'string',
        'segment_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events/list', sValidator('query', type({ 'page?': 'string' })), (c) => { throw new Error('Not implemented') })
