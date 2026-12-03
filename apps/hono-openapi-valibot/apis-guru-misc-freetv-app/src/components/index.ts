import * as v from 'valibot'

export const NewsItemSchema = v.pipe(
  v.partial(
    v.object({ created: v.string(), ref: v.string(), thumbnail: v.string(), title: v.string() }),
  ),
  v.metadata({ ref: 'NewsItem' }),
)

export type NewsItem = v.InferOutput<typeof NewsItemSchema>

export const ApiResponseSchema = v.pipe(
  v.object({
    getLatestNewsForChatGPT: v.pipe(
      v.array(NewsItemSchema),
      v.description('The list of latest news.'),
    ),
  }),
  v.metadata({ ref: 'ApiResponse' }),
)

export type ApiResponse = v.InferOutput<typeof ApiResponseSchema>
