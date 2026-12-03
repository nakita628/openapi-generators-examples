import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const ratingHandler = new Hono().get(
  '/rating/:productId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
