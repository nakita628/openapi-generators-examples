import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const schemasHandler = new Hono()
  .get('/schemas/registrations/', (c) => { throw new Error('Not implemented') })
  .get(
    '/schemas/registrations/:registration_schema_id',
    sValidator('param', z.object({ registration_schema_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
