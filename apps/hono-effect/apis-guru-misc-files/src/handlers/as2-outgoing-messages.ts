import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const as2OutgoingMessagesHandler = new Hono().get(
  '/as2_outgoing_messages',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        cursor: Schema.optionalKey(Schema.String),
        per_page: Schema.optionalKey(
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
        sort_by: Schema.optionalKey(Schema.Struct({})),
        filter: Schema.optionalKey(Schema.Struct({})),
        filter_gt: Schema.optionalKey(Schema.Struct({})),
        filter_gteq: Schema.optionalKey(Schema.Struct({})),
        filter_like: Schema.optionalKey(Schema.Struct({})),
        filter_lt: Schema.optionalKey(Schema.Struct({})),
        filter_lteq: Schema.optionalKey(Schema.Struct({})),
        as2_partner_id: Schema.optionalKey(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
