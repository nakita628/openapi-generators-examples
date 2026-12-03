import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const NewsItemSchema = Schema.Struct({
  created: Schema.optionalKey(Schema.String),
  ref: Schema.optionalKey(Schema.String),
  thumbnail: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
})

export type NewsItem = Schema.Schema.Type<typeof NewsItemSchema>

export const ApiResponseSchema = Schema.Struct({
  getLatestNewsForChatGPT: Schema.Array(NewsItemSchema).annotate({
    description: 'The list of latest news.',
  }),
})

export type ApiResponse = Schema.Schema.Type<typeof ApiResponseSchema>

export const getServicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mobile: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literal(1))),
      funcs: Schema.Literal('getLatestNewsForChatGPT'),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})
