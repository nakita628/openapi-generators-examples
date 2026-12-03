import * as z from 'zod'

export const NewsItemSchema = z
  .object({
    created: z.string().exactOptional(),
    ref: z.string().exactOptional(),
    thumbnail: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ ref: 'NewsItem' })

export type NewsItem = z.infer<typeof NewsItemSchema>

export const ApiResponseSchema = z
  .object({
    getLatestNewsForChatGPT: z
      .array(NewsItemSchema)
      .meta({ description: 'The list of latest news.' }),
  })
  .meta({ ref: 'ApiResponse' })

export type ApiResponse = z.infer<typeof ApiResponseSchema>
