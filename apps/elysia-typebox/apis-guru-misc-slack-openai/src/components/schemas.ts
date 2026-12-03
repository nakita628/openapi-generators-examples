import { t } from 'elysia'

export const ResultSchema = t.Object({
  message: t.Optional(t.String()),
  permalink: t.Optional(t.String()),
})

export const SearchRequestSchema = t.Object({ query: t.String({ description: 'Search query' }) })
