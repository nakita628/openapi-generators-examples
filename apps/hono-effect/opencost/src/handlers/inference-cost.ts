import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const inferenceCostHandler = new Hono()
  .get(
    '/inferenceCost/total',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window: Schema.String,
          costBasis: Schema.Literals(['allocation', 'usage']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('allocation')),
          ),
          aggregate: Schema.optionalKey(Schema.String),
          accumulate: Schema.optionalKey(Schema.Literals(['hour', 'day', 'week', 'month'])),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inferenceCost/timeseries',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window: Schema.String,
          accumulate: Schema.Literals(['hour', 'day', 'week', 'month']),
          costBasis: Schema.Literals(['allocation', 'usage']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('allocation')),
          ),
          aggregate: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
