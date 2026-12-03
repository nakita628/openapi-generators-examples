import { Elysia } from 'elysia'
import {
  CreateNumberOrderRequestSchema,
  ErrorSchema,
  ErrorsSchema,
  NumberOrderSchema,
  NumberOrderWithPhoneNumbersSchema,
  PaginationMetaSchema,
  PhoneNumberSchema,
  PhoneNumberRegulatoryRequirementSchema,
  SubNumberOrderRegulatoryRequirementSchema,
  UpdateNumberOrderRequestSchema,
} from '../../components/schemas'
import { NumberOrdersModel } from './model'

export const numberOrders = new Elysia()
  .model({
    CreateNumberOrderRequest: CreateNumberOrderRequestSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NumberOrder: NumberOrderSchema,
    NumberOrderWithPhoneNumbers: NumberOrderWithPhoneNumbersSchema,
    PaginationMeta: PaginationMetaSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneNumberRegulatoryRequirement: PhoneNumberRegulatoryRequirementSchema,
    SubNumberOrderRegulatoryRequirement: SubNumberOrderRegulatoryRequirementSchema,
    UpdateNumberOrderRequest: UpdateNumberOrderRequestSchema,
  })
  .get('/number_orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumberOrdersModel.listNumberOrdersQuery,
    response: { 200: NumberOrdersModel.listNumberOrdersResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Orders'],
      summary: 'List number orders',
      description: 'Get a paginated list of number orders.',
      operationId: 'listNumberOrders',
    },
  })
  .post('/number_orders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateNumberOrderRequest',
    response: { 200: NumberOrdersModel.createNumberOrderResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Orders'],
      summary: 'Create a number order',
      description: 'Creates a phone number order.',
      operationId: 'createNumberOrder',
      callbacks: {
        numberOrderStatusUpdate: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/NumberOrderedEvent' },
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
  .get('/number_orders/:number_order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NumberOrdersModel.retrieveNumberOrderParams,
    response: { 200: NumberOrdersModel.retrieveNumberOrderResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Orders'],
      summary: 'Retrieve a number order',
      description: 'Get an existing phone number order.',
      operationId: 'retrieveNumberOrder',
    },
  })
  .patch('/number_orders/:number_order_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NumberOrdersModel.updateNumberOrderParams,
    body: 'UpdateNumberOrderRequest',
    response: { 200: NumberOrdersModel.updateNumberOrderResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Orders'],
      summary: 'Update a number order',
      description: 'Updates a phone number order.',
      operationId: 'updateNumberOrder',
    },
  })
