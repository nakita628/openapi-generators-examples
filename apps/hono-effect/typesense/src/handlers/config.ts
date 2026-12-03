import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const configHandler = new Hono().post(
  '/config',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'log-slow-requests-time-ms': Schema.Number.check(Schema.isInt()) }).annotate({
        jsonSchemaExamples: ['{"log-slow-requests-time-ms": 2000}\n'],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
