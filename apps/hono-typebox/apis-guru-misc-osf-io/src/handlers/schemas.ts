import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const schemasHandler = new Hono()
  .get('/schemas/registrations/', (c) => { throw new Error('Not implemented') })
  .get(
    '/schemas/registrations/:registration_schema_id',
    tbValidator('param', Type.Object({ registration_schema_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
