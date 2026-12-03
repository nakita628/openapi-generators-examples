import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const salePriceHistogramHandler = new Hono().get(
  '/salePriceHistogram',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        jwt: Schema.String,
        modelName: Schema.String,
        brandName: Schema.String,
        regionName: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('REGION_STATE_CA')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
