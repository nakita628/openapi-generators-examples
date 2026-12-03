import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const districtAdminsHandler = new Hono()
  .get(
    '/district_admins',
    sValidator(
      'query',
      type({ 'starting_after?': 'string', 'ending_before?': 'string', 'show_links?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/district_admins/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
