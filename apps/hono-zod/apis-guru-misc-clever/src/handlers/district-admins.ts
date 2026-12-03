import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const districtAdminsHandler = new Hono()
  .get(
    '/district_admins',
    sValidator(
      'query',
      z.object({
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
        show_links: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/district_admins/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
