import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const factHandler = new Hono()
  .get(
    '/fact',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fact',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fact: Schema.String,
          category: Schema.String,
          subcategory: Schema.String,
          tags: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fact',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/categories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/fod',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/fact/fod/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/fact/numbers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/born',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/died',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/onthisday/event',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/random',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(Schema.String),
          subcategory: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fact/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
          subcategory: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
