import { Type, type Static } from 'typebox'

export const ResultSchema = Type.Object({
  message: Type.Optional(Type.String()),
  permalink: Type.Optional(Type.String()),
})

export type Result = Static<typeof ResultSchema>

export const SearchRequestSchema = Type.Object({
  query: Type.String({ description: 'Search query' }),
})

export type SearchRequest = Static<typeof SearchRequestSchema>
