import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const foodHandler = new Hono()
  .get(
    '/food/branded/barcode.php',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/branded/name.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))),
          ),
          page: Schema.optionalKey(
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
    '/food/branded/search.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allergen: Schema.optionalKey(Schema.String),
          brand: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          diet: Schema.optionalKey(Schema.Literals(['Vegan', 'Vegetarian', 'Gluten Free'])),
          ingredient: Schema.optionalKey(Schema.String),
          keyword: Schema.optionalKey(Schema.String),
          mineral: Schema.optionalKey(Schema.String),
          nutrient: Schema.optionalKey(Schema.String),
          palm_oil: Schema.optionalKey(Schema.String),
          trace: Schema.optionalKey(Schema.String),
          vitamin: Schema.optionalKey(Schema.String),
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]))),
          ),
          page: Schema.optionalKey(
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
    '/food/ingredient/search.php',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          find: Schema.String,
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3]))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
