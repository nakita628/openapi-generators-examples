import { Type, type Static } from 'typebox'

export const NewsItemSchema = Type.Object({
  created: Type.Optional(Type.String()),
  ref: Type.Optional(Type.String()),
  thumbnail: Type.Optional(Type.String()),
  title: Type.Optional(Type.String()),
})

export type NewsItem = Static<typeof NewsItemSchema>

export const ApiResponseSchema = Type.Object({
  getLatestNewsForChatGPT: Type.Array(NewsItemSchema, { description: 'The list of latest news.' }),
})

export type ApiResponse = Static<typeof ApiResponseSchema>
