import { Elysia } from 'elysia'
import { BiddingFunctionSchema, ListBiddingFunctionsResponseSchema } from '../../components/schemas'
import { V1alphaModel } from './model'

export const v1alpha = new Elysia()
  .model({
    BiddingFunction: BiddingFunctionSchema,
    ListBiddingFunctionsResponse: ListBiddingFunctionsResponseSchema,
  })
  .get('/v1alpha/:parent/biddingFunctions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.realtimebiddingBiddersBiddingFunctionsListParams,
    query: V1alphaModel.realtimebiddingBiddersBiddingFunctionsListQuery,
    response: { 200: 'ListBiddingFunctionsResponse' },
    detail: {
      tags: ['bidders'],
      description: 'Lists the bidding functions that a bidder currently has registered.',
      operationId: 'realtimebidding.bidders.biddingFunctions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/realtime-bidding'],
          Oauth2c: ['https://www.googleapis.com/auth/realtime-bidding'],
        },
      ],
    },
  })
  .post('/v1alpha/:parent/biddingFunctions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.realtimebiddingBiddersBiddingFunctionsCreateParams,
    query: V1alphaModel.realtimebiddingBiddersBiddingFunctionsCreateQuery,
    body: 'BiddingFunction',
    response: { 200: 'BiddingFunction' },
    detail: {
      tags: ['bidders'],
      description: 'Creates a new bidding function.',
      operationId: 'realtimebidding.bidders.biddingFunctions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/realtime-bidding'],
          Oauth2c: ['https://www.googleapis.com/auth/realtime-bidding'],
        },
      ],
    },
  })
