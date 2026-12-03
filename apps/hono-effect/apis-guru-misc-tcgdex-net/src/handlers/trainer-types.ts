import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const trainerTypesHandler = new Hono()
  .get('/trainer-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/trainer-types/:trainer-type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'trainer-type': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
