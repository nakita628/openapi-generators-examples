import { Elysia, t } from 'elysia'
import {
  RateSchema,
  RateLimitSchema,
  RateLimitsResponseSchema,
  ResourceSchema,
} from '../../components/schemas'
import { RateLimitModel } from './model'

export const rateLimit = new Elysia()
  .model({
    Rate: RateSchema,
    RateLimit: RateLimitSchema,
    RateLimitsResponse: RateLimitsResponseSchema,
    Resource: ResourceSchema,
  })
  .get('/rate_limit', ({ query }) => { throw new Error('Not implemented') }, {
    query: RateLimitModel.getRateLimitsQuery,
    response: { 200: 'RateLimitsResponse', 204: t.Void(), 500: t.Void() },
    detail: {
      tags: ['rate_limit'],
      description:
        'This method retrieves the call limit and utilization data for an application. The data is retrieved for all RESTful APIs and the legacy Trading API.  <br><br>The response from <b>getRateLimits</b> includes a list of the applicable resources and the "call limit", or quota, that is set for each resource. In addition to quota information, the response also includes the number of remaining calls available before the limit is reached, the time remaining before the quota resets, and the length of the "time window" to which the quota applies.  <br><br>By default, this method returns utilization data for all RESTful API and the legacy Trading API resources. Use the <b>api_name</b> and <b>api_context</b> query parameters to filter the response to only the desired APIs.  <br><br>For more on call limits, see <a href="https://developer.ebay.com/support/app-check " target="_blank">Compatible Application Check</a>.',
      operationId: 'getRateLimits',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
    },
  })
