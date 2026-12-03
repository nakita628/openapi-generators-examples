import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const schemasHandler = new Hono()
  .get('/schemas/registrations/', (c) => { throw new Error('Not implemented') })
  .get(
    '/schemas/registrations/:registration_schema_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ registration_schema_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
