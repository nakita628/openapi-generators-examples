import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResultSchema = v.partial(v.object({ message: v.string(), permalink: v.string() }))

export type Result = v.InferOutput<typeof ResultSchema>

export const SearchRequestSchema = v.object({
  query: v.pipe(v.string(), v.description('Search query')),
})

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const postAiAlphaSearchMessagesHandler = defineHandler({
  json: SearchRequestSchema,
  response: v.object({
    ok: v.pipe(
      v.boolean(),
      v.description('Boolean indicating whether or not the request was successful'),
    ),
    results: v.optional(v.array(ResultSchema)),
  }),
})
