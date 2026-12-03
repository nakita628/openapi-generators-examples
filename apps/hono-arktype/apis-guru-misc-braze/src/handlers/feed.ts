import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const feedHandler = new Hono()
  .get(
    '/feed/data_series',
    sValidator(
      'query',
      type({
        'card_id?': 'string',
        'length?': 'string',
        'unit?': 'string',
        'ending_at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/feed/details', sValidator('query', type({ 'card_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/feed/list',
    sValidator(
      'query',
      type({ 'page?': 'string', 'include_archived?': 'string', 'sort_direction?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
