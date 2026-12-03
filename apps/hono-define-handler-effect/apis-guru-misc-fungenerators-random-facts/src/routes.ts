import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const getFactHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
})

export const putFactHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fact: Schema.String,
      category: Schema.String,
      subcategory: Schema.String,
      tags: Schema.String,
    }),
  ),
})

export const deleteFactHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getFactCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getFactFodHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.optionalKey(Schema.String) })),
})

export const getFactFodCategoriesHandler = defineHandler({})

export const getFactNumbersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getFactOnthisdayBornHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      month: Schema.optionalKey(Schema.String),
      day: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getFactOnthisdayDiedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      month: Schema.optionalKey(Schema.String),
      day: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getFactOnthisdayEventHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      month: Schema.optionalKey(Schema.String),
      day: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getFactRandomHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.optionalKey(Schema.String),
      subcategory: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getFactSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      category: Schema.optionalKey(Schema.String),
      subcategory: Schema.optionalKey(Schema.String),
    }),
  ),
})
