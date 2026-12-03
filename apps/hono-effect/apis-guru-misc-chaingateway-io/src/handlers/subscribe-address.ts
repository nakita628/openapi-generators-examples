import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SubscribeAddressRequestSchema } from '../components'

export const subscribeAddressHandler = new Hono().post(
  '/subscribeAddress',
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
  sValidator('json', Schema.toStandardSchemaV1(SubscribeAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
