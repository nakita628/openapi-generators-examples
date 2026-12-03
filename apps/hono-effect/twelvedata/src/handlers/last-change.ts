import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { EndpointEnumSchema } from '../components'

export const lastChangeHandler = new Hono().get(
  '/last_change/:endpoint',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ endpoint: EndpointEnumSchema }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        start_date: Schema.optionalKey(Schema.String),
        symbol: Schema.optionalKey(Schema.String),
        exchange: Schema.optionalKey(Schema.String),
        mic_code: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String),
        page: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
        outputsize: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(30n))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
