import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const schemasHandler = new Hono()
  .get('/schemas/registrations/', (c) => { throw new Error('Not implemented') })
  .get(
    '/schemas/registrations/:registration_schema_id',
    sValidator('param', type({ registration_schema_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
