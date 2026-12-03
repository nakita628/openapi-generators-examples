import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { MarketEnumSchema } from '../components'

export const marketMoversHandler = new Hono().get(
  '/market_movers/:market',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ market: MarketEnumSchema }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        direction: Schema.Literals(['gainers', 'losers']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('gainers')),
        ),
        outputsize: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(50n),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(30n))),
        country: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('USA'))),
        price_greater_than: Schema.optionalKey(Schema.String),
        dp: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
