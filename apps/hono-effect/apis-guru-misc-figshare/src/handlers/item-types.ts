import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const itemTypesHandler = new Hono().get(
  '/item_types',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        group_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
