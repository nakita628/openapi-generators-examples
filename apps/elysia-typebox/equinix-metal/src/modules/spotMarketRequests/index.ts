import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  HrefSchema,
  MetroSchema,
  SpotMarketRequestSchema,
  SpotMarketRequestMetroSchema,
} from '../../components/schemas'
import { SpotMarketRequestsModel } from './model'

export const spotMarketRequests = new Elysia()
  .model({
    Error: ErrorSchema,
    Href: HrefSchema,
    Metro: MetroSchema,
    SpotMarketRequest: SpotMarketRequestSchema,
    SpotMarketRequestMetro: SpotMarketRequestMetroSchema,
  })
  .get('/spot-market-requests/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpotMarketRequestsModel.findSpotMarketRequestByIdParams,
    query: SpotMarketRequestsModel.findSpotMarketRequestByIdQuery,
    response: { 200: 'SpotMarketRequest', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['SpotMarket'],
      summary: 'Retrieve a spot market request',
      description: 'Returns a single spot market request',
      operationId: 'findSpotMarketRequestById',
    },
  })
  .delete('/spot-market-requests/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpotMarketRequestsModel.deleteSpotMarketRequestParams,
    query: SpotMarketRequestsModel.deleteSpotMarketRequestQuery,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['SpotMarket'],
      summary: 'Delete the spot market request',
      description: 'Deletes the spot market request.',
      operationId: 'deleteSpotMarketRequest',
    },
  })
