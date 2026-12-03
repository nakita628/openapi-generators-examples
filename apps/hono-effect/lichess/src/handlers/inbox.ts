import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const inboxHandler = new Hono().post(
  '/inbox/:username',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['someplayer'] }) }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        text: Schema.String.annotate({ jsonSchemaExamples: ['Thank you for the game!'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
