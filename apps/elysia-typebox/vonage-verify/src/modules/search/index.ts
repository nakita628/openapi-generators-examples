import { Elysia } from 'elysia'
import {
  EstimatedPriceMessagesSentSchema,
  SearchErrorResponseSchema,
  SearchResponseSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    EstimatedPriceMessagesSent: EstimatedPriceMessagesSentSchema,
    SearchErrorResponse: SearchErrorResponseSchema,
    SearchResponse: SearchResponseSchema,
  })
  .get('/search/:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.verifySearchParams,
    query: SearchModel.verifySearchQuery,
    response: { 200: SearchModel.verifySearchResponse200 },
    detail: {
      tags: [],
      summary: 'Verify Search',
      description:
        'Use Verify search to check the status of past or current verification requests:\n\n1. Send a Verify search request containing the `request_id`s of the verification requests you are interested in.\n2. Use the `status` of each verification request in the `checks` array of the response object to determine the outcome.\n\n*Note that this endpoint is available by `POST` request as well as `GET`.*',
      operationId: 'verifySearch',
    },
  })
