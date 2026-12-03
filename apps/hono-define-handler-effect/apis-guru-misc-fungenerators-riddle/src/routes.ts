import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const getRiddleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
})

export const putRiddleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ question: Schema.String, category: Schema.String, answer: Schema.String }),
  ),
})

export const postRiddleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ question: Schema.String, category: Schema.String, answer: Schema.String }),
  ),
})

export const deleteRiddleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getRiddleRandomHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.optionalKey(Schema.String) })),
})

export const getRiddleSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      category: Schema.optionalKey(Schema.String),
    }),
  ),
})
