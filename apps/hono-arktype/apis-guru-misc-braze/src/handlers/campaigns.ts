import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns/data_series',
    sValidator(
      'query',
      type({ 'campaign_id?': 'string', 'length?': 'string', 'ending_at?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/campaigns/details', sValidator('query', type({ 'campaign_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/campaigns/list',
    sValidator(
      'query',
      type({
        'page?': 'string',
        'include_archived?': 'string',
        'sort_direction?': 'string',
        'last_edit.time[gt]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
