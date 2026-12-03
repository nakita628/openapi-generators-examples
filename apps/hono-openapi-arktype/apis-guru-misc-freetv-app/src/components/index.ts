import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const NewsItemSchema = type({
  'created?': 'string',
  'ref?': 'string',
  'thumbnail?': 'string',
  'title?': 'string',
}).configure({ ref: 'NewsItem' })

export type NewsItem = typeof NewsItemSchema.infer

export const ApiResponseSchema = type({
  getLatestNewsForChatGPT: type(NewsItemSchema).array().describe('The list of latest news.'),
}).configure({ ref: 'ApiResponse' })

export type ApiResponse = typeof ApiResponseSchema.infer
