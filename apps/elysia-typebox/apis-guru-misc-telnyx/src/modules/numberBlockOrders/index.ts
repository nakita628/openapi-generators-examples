import { Elysia } from 'elysia'
import {
  CreateNumberBlockOrderRequestSchema,
  ErrorSchema,
  ErrorsSchema,
  NumberBlockOrderSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { NumberBlockOrdersModel } from './model'

export const numberBlockOrders = new Elysia()
  .model({
    CreateNumberBlockOrderRequest: CreateNumberBlockOrderRequestSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NumberBlockOrder: NumberBlockOrderSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/number_block_orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumberBlockOrdersModel.listNumberBlockOrdersQuery,
    response: { 200: NumberBlockOrdersModel.listNumberBlockOrdersResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Block Orders'],
      summary: 'List number block orders',
      description: 'Get a paginated list of number block orders.',
      operationId: 'listNumberBlockOrders',
    },
  })
  .post('/number_block_orders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateNumberBlockOrderRequest',
    response: { 200: NumberBlockOrdersModel.createNumberBlockOrderResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Block Orders'],
      summary: 'Create a number block order',
      description: 'Creates a phone number block order.',
      operationId: 'createNumberBlockOrder',
      callbacks: {
        numberOrderStatusUpdate: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/NumberOrderBlockEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return a HTTP 200, otherwise we will reattempt to deliver the webhook to the failover URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .get('/number_block_orders/:number_block_order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NumberBlockOrdersModel.retrieveNumberBlockOrderParams,
    response: {
      200: NumberBlockOrdersModel.retrieveNumberBlockOrderResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Block Orders'],
      summary: 'Retrieve a number block order',
      description: 'Get an existing phone number block order.',
      operationId: 'retrieveNumberBlockOrder',
    },
  })
