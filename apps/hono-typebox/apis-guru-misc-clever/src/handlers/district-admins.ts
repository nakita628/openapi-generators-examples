import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const districtAdminsHandler = new Hono()
  .get(
    '/district_admins',
    tbValidator(
      'query',
      Type.Object({
        starting_after: Type.Optional(Type.String()),
        ending_before: Type.Optional(Type.String()),
        show_links: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/district_admins/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
