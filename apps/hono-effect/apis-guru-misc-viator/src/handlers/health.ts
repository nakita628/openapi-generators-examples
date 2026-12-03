import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const healthHandler = new Hono().get(
  '/health/check',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
