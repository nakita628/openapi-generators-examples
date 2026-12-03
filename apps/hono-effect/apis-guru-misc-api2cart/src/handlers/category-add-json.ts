import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const categoryAddJsonHandler = new Hono().post(
  '/category.add.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String,
        parent_id: Schema.optionalKey(Schema.String),
        stores_ids: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
        store_id: Schema.optionalKey(Schema.String),
        lang_id: Schema.optionalKey(Schema.String),
        avail: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        sort_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        created_time: Schema.optionalKey(Schema.String),
        modified_time: Schema.optionalKey(Schema.String),
        description: Schema.optionalKey(Schema.String),
        meta_title: Schema.optionalKey(Schema.String),
        meta_description: Schema.optionalKey(Schema.String),
        meta_keywords: Schema.optionalKey(Schema.String),
        seo_url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
