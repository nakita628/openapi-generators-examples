import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { IntervalEnumSchema } from '../components'

export const earliestTimestampHandler = new Hono().get(
  '/earliest_timestamp',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        symbol: Schema.optionalKey(Schema.String),
        figi: Schema.optionalKey(Schema.String),
        isin: Schema.optionalKey(Schema.String),
        cusip: Schema.optionalKey(Schema.String),
        interval: IntervalEnumSchema,
        exchange: Schema.optionalKey(Schema.String),
        mic_code: Schema.optionalKey(Schema.String),
        timezone: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Exchange'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
