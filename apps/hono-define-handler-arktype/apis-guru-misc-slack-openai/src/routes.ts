import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResultSchema = type({ 'message?': 'string', 'permalink?': 'string' })

export type Result = typeof ResultSchema.infer

export const SearchRequestSchema = type({ query: type('string').describe('Search query') })

export type SearchRequest = typeof SearchRequestSchema.infer

export const postAiAlphaSearchMessagesHandler = defineHandler({
  json: { '~standard': SearchRequestSchema['~standard'] },
  response: {
    '~standard': type({
      ok: type('boolean').describe('Boolean indicating whether or not the request was successful'),
      'results?': type(ResultSchema).array(),
    })['~standard'],
  },
})
