import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const hitsHandler = new Hono().get(
  '/hits',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        timeframe: Schema.Literals([
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'custom',
        ]),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        ),
        offset: Schema.optionalKey(Schema.String),
        fromDay: Schema.optionalKey(Schema.String),
        toDay: Schema.optionalKey(Schema.String),
        filter: Schema.optionalKey(
          Schema.Literals(['spiders', 'uniques', 'nonuniques', 'conversions']),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
