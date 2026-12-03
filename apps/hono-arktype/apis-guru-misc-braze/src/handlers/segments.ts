import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const segmentsHandler = new Hono()
  .get(
    '/segments/data_series',
    sValidator(
      'query',
      type({ 'segment_id?': 'string', 'length?': 'string', 'ending_at?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/segments/details', sValidator('query', type({ 'segment_id?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/segments/list',
    sValidator('query', type({ 'page?': 'string', 'sort_direction?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
