import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResultSchema = z.object({
  message: z.string().exactOptional(),
  permalink: z.string().exactOptional(),
})

export type Result = z.infer<typeof ResultSchema>

export const SearchRequestSchema = z.object({
  query: z.string().meta({ description: 'Search query' }),
})

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const postAiAlphaSearchMessagesHandler = defineHandler({
  json: SearchRequestSchema,
  response: z.object({
    ok: z
      .boolean()
      .meta({ description: 'Boolean indicating whether or not the request was successful' }),
    results: z.array(ResultSchema).exactOptional(),
  }),
})
