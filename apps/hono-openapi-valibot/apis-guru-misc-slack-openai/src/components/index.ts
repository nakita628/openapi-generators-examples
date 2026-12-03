import * as v from 'valibot'

export const ResultSchema = v.pipe(
  v.partial(v.object({ message: v.string(), permalink: v.string() })),
  v.metadata({ ref: 'Result' }),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const SearchRequestSchema = v.pipe(
  v.object({ query: v.pipe(v.string(), v.description('Search query')) }),
  v.metadata({ ref: 'searchRequest' }),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>
