import { defineHandler } from 'hono/factory'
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

export const getServicesHandler = defineHandler({
  query: {
    '~standard': type({
      mobile: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1'),
      funcs: "'getLatestNewsForChatGPT'",
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})
