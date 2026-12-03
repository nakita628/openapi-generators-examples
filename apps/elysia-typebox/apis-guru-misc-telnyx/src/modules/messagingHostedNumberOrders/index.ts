import { Elysia } from 'elysia'
import {
  CreateMessagingHostedNumberOrderRequestSchema,
  ErrorSchema,
  ErrorsSchema,
  HostedNumberSchema,
  MessagingHostedNumberOrderSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { MessagingHostedNumberOrdersModel } from './model'

export const messagingHostedNumberOrders = new Elysia()
  .model({
    CreateMessagingHostedNumberOrderRequest: CreateMessagingHostedNumberOrderRequestSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    HostedNumber: HostedNumberSchema,
    MessagingHostedNumberOrder: MessagingHostedNumberOrderSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/messaging_hosted_number_orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessagingHostedNumberOrdersModel.listMessagingHostedNumberOrderQuery,
    response: {
      200: MessagingHostedNumberOrdersModel.listMessagingHostedNumberOrderResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Messaging Hosted Number'],
      summary: 'List messaging hosted number orders',
      operationId: 'listMessagingHostedNumberOrder',
    },
  })
  .post('/messaging_hosted_number_orders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateMessagingHostedNumberOrderRequest',
    response: {
      200: MessagingHostedNumberOrdersModel.createMessagingHostedNumberOrderResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Messaging Hosted Number'],
      summary: 'Create a messaging hosted number order',
      operationId: 'createMessagingHostedNumberOrder',
    },
  })
  .get('/messaging_hosted_number_orders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingHostedNumberOrdersModel.retrieveMessagingHostedNumberOrderParams,
    response: {
      200: MessagingHostedNumberOrdersModel.retrieveMessagingHostedNumberOrderResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Messaging Hosted Number'],
      summary: 'Retrieve a messaging hosted number order',
      operationId: 'retrieveMessagingHostedNumberOrder',
    },
  })
  .post('/messaging_hosted_number_orders/:id/actions/file_upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingHostedNumberOrdersModel.uploadFileMessagingHostedNumberOrderParams,
    body: MessagingHostedNumberOrdersModel.uploadFileMessagingHostedNumberOrderBody,
    response: {
      200: MessagingHostedNumberOrdersModel.uploadFileMessagingHostedNumberOrderResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Messaging Hosted Number'],
      summary: 'Upload file required for a messaging hosted number order',
      operationId: 'uploadFileMessagingHostedNumberOrder',
    },
  })
