import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NewsItemSchema = v.partial(
  v.object({ created: v.string(), ref: v.string(), thumbnail: v.string(), title: v.string() }),
)

export type NewsItem = v.InferOutput<typeof NewsItemSchema>

export const ApiResponseSchema = v.object({
  getLatestNewsForChatGPT: v.pipe(
    v.array(NewsItemSchema),
    v.description('The list of latest news.'),
  ),
})

export type ApiResponse = v.InferOutput<typeof ApiResponseSchema>

export const getServicesHandler = defineHandler({
  query: v.object({
    mobile: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [1] }),
      v.transform((input) => Number(input)),
      v.literal(1),
    ),
    funcs: v.literal('getLatestNewsForChatGPT'),
  }),
  response: ApiResponseSchema,
})
