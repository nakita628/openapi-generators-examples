import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const atozHandler = new Hono().get(
  '/atoz/:letter/programmes',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ letter: Schema.String.check(Schema.isPattern(/[a-z](0-9)/)) }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('web')),
        ),
        page: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        per_page: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        initial_child_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
        sort: Schema.Literal('title'),
        sort_direction: Schema.Literals(['asc', 'desc']),
        availability: Schema.Literals(['all', 'available']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('available')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
