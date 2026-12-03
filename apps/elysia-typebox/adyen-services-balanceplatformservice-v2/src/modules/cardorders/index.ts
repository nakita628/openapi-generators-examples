import { Elysia } from 'elysia'
import {
  CardOrderSchema,
  CardOrderItemSchema,
  CardOrderItemDeliveryStatusSchema,
  InvalidFieldSchema,
  JSONObjectSchema,
  PaginatedGetCardOrderItemResponseSchema,
  PaginatedGetCardOrderResponseSchema,
  RestServiceErrorSchema,
} from '../../components/schemas'
import { CardordersModel } from './model'

export const cardorders = new Elysia()
  .model({
    CardOrder: CardOrderSchema,
    CardOrderItem: CardOrderItemSchema,
    CardOrderItemDeliveryStatus: CardOrderItemDeliveryStatusSchema,
    InvalidField: InvalidFieldSchema,
    JSONObject: JSONObjectSchema,
    PaginatedGetCardOrderItemResponse: PaginatedGetCardOrderItemResponseSchema,
    PaginatedGetCardOrderResponse: PaginatedGetCardOrderResponseSchema,
    RestServiceError: RestServiceErrorSchema,
  })
  .get('/cardorders', ({ query }) => { throw new Error('Not implemented') }, {
    query: CardordersModel.getCardordersQuery,
    response: {
      200: 'PaginatedGetCardOrderResponse',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Card orders'],
      summary: 'Get a list of card orders',
      description: 'Returns a paginated list of card orders.',
      operationId: 'get-cardorders',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/cardorders/:id/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardordersModel.getCardordersIdItemsParams,
    query: CardordersModel.getCardordersIdItemsQuery,
    response: {
      200: 'PaginatedGetCardOrderItemResponse',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Card orders'],
      summary: 'Get card order items',
      description: 'Returns the item list of a specific card order.',
      operationId: 'get-cardorders-id-items',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
