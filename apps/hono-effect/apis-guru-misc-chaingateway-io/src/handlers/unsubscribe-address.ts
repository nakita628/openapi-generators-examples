import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UnsubscribeAddressRequestSchema } from '../components'

export const unsubscribeAddressHandler = new Hono().post(
  '/unsubscribeAddress',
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
  sValidator('json', Schema.toStandardSchemaV1(UnsubscribeAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
