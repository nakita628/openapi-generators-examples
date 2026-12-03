import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  GetRateLimitsResponseSchema,
  LimitInfoSchema,
} from '../../components/schemas'
import { RateLimitsModel } from './model'

export const rateLimits = new Elysia()
  .model({
    APIError: APIErrorSchema,
    GetRateLimitsResponse: GetRateLimitsResponseSchema,
    LimitInfo: LimitInfoSchema,
  })
  .get('/rate_limits', ({ query }) => { throw new Error('Not implemented') }, {
    query: RateLimitsModel.GetRateLimitsQuery,
    response: { 200: 'GetRateLimitsResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings'],
      summary: 'Get rate limits',
      description: 'Get rate limits usage and quotas',
      operationId: 'GetRateLimits',
    },
  })
