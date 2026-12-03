import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const webcronHandler = new Hono().get(
  '/webcron',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
