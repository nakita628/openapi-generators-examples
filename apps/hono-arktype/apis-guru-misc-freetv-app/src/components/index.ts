import { type } from 'arktype'

export const NewsItemSchema = type({
  'created?': 'string',
  'ref?': 'string',
  'thumbnail?': 'string',
  'title?': 'string',
})

export type NewsItem = typeof NewsItemSchema.infer

export const ApiResponseSchema = type({
  getLatestNewsForChatGPT: type(NewsItemSchema).array().describe('The list of latest news.'),
})

export type ApiResponse = typeof ApiResponseSchema.infer
