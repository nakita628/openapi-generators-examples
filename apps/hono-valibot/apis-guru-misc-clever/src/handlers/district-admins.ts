import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const districtAdminsHandler = new Hono()
  .get(
    '/district_admins',
    sValidator(
      'query',
      v.partial(
        v.object({ starting_after: v.string(), ending_before: v.string(), show_links: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/district_admins/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
