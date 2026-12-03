import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const listsHandler = new Hono()
  .get(
    '/lists/best-sellers/history.json',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'age-group': Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          contributor: Schema.optionalKey(Schema.String),
          isbn: Schema.optionalKey(Schema.String),
          price: Schema.optionalKey(Schema.String),
          publisher: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/names.:format',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'jsonp']) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ 'api-key': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/overview.:format',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'jsonp']) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          published_date: Schema.optionalKey(Schema.String),
          'api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:date/:list.json',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ date: Schema.String, list: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isbn: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          'list-name': Schema.optionalKey(Schema.String),
          'published-date': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'bestsellers-date': Schema.optionalKey(Schema.String),
          'weeks-on-list': Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          rank: Schema.optionalKey(Schema.String),
          'rank-last-week': Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isMultipleOf(20)),
          ),
          'sort-order': Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
