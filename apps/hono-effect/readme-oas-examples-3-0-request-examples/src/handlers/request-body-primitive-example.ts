import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PetSchema, PetsSchema } from '../components'

export const requestBodyPrimitiveExampleHandler = new Hono()
  .put(
    '/requestBody-primitive-example',
    sValidator('json', Schema.toStandardSchemaV1(PetsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requestBody-primitive-example',
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requestBody-primitive-example',
    sValidator('json', Schema.toStandardSchemaV1(PetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
