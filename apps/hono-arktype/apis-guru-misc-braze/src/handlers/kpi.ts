import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const kpiHandler = new Hono()
  .get(
    '/kpi/dau/data_series',
    sValidator('query', type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/mau/data_series',
    sValidator('query', type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/new_users/data_series',
    sValidator('query', type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/uninstalls/data_series',
    sValidator('query', type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
