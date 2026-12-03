import * as z from 'zod'

export const ResultSchema = z
  .object({ message: z.string().exactOptional(), permalink: z.string().exactOptional() })
  .meta({ ref: 'Result' })

export type Result = z.infer<typeof ResultSchema>

export const SearchRequestSchema = z
  .object({ query: z.string().meta({ description: 'Search query' }) })
  .meta({ ref: 'searchRequest' })

export type SearchRequest = z.infer<typeof SearchRequestSchema>
