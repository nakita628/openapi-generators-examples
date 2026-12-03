import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NewsItemSchema = z.object({
  created: z.string().exactOptional(),
  ref: z.string().exactOptional(),
  thumbnail: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type NewsItem = z.infer<typeof NewsItemSchema>

export const ApiResponseSchema = z.object({
  getLatestNewsForChatGPT: z
    .array(NewsItemSchema)
    .meta({ description: 'The list of latest news.' }),
})

export type ApiResponse = z.infer<typeof ApiResponseSchema>

export const getServicesHandler = defineHandler({
  query: z.object({
    mobile: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.literal(1),
    ),
    funcs: z.literal('getLatestNewsForChatGPT'),
  }),
  response: ApiResponseSchema,
})
