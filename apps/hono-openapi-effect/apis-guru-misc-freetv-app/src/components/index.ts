import { Schema } from 'effect'

export const NewsItemSchema = Schema.Struct({
  created: Schema.optionalKey(Schema.String),
  ref: Schema.optionalKey(Schema.String),
  thumbnail: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'NewsItem' })

export type NewsItem = Schema.Schema.Type<typeof NewsItemSchema>

export const ApiResponseSchema = Schema.Struct({
  getLatestNewsForChatGPT: Schema.Array(NewsItemSchema).annotate({
    description: 'The list of latest news.',
  }),
}).annotate({ identifier: 'ApiResponse' })

export type ApiResponse = Schema.Schema.Type<typeof ApiResponseSchema>
