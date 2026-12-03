import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const featureHandler = new Hono()
  .get(
    '/feature',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('netflix-monthly')),
          ),
          date: Schema.String.check(Schema.isPattern(/date/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2018-09-15')),
          ),
          start: Schema.String.check(Schema.isPattern(/date/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2018-09-15')),
          ),
          end: Schema.String.check(Schema.isPattern(/date/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2018-10-15')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feature/:featureId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ featureId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
