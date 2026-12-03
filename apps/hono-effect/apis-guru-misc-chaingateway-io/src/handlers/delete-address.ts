import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteAddressRequestSchema } from '../components'

export const deleteAddressHandler = new Hono().post(
  '/deleteAddress',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.annotate({
          jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
        }),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeleteAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
