import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const cryptocurrencyExchangesHandler = new Hono().get(
  '/cryptocurrency_exchanges',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.Literals(['JSON', 'CSV']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('JSON')),
        ),
        delimiter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(';'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
