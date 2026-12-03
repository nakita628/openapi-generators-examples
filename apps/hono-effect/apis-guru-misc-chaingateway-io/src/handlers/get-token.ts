import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetTokenRequestSchema } from '../components'

export const getTokenHandler = new Hono().post(
  '/getToken',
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
  sValidator('json', Schema.toStandardSchemaV1(GetTokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
