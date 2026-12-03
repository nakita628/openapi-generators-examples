import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const targetsHandler = new Hono()
  .get(
    '/targets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scrapePool: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/metadata',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          match_target: Schema.optionalKey(Schema.String),
          metric: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/relabel_steps',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ scrapePool: Schema.String, labels: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
