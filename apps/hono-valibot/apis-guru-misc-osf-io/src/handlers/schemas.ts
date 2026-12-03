import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const schemasHandler = new Hono()
  .get('/schemas/registrations/', (c) => { throw new Error('Not implemented') })
  .get(
    '/schemas/registrations/:registration_schema_id',
    sValidator('param', v.object({ registration_schema_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
