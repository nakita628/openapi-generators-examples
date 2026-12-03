import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const catalogHandler = new Hono().get(
  '/catalog/pvt/skusellers/:skuId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ skuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
