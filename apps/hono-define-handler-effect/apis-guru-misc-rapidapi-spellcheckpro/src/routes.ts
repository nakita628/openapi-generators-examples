import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const postCheckSpellingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-rapidapi-key': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ru'] })),
      text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Добрый вее!'] })),
    }),
  ),
})
