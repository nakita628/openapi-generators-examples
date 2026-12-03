import { Elysia } from 'elysia'
import {
  CreateLongCodeMessageRequestSchema,
  CreateMessageRequestSchema,
  CreateNumberPoolMessageRequestSchema,
  CreateShortCodeMessageRequestSchema,
  ErrorSchema,
  ErrorsSchema,
  OutboundMessagePayloadSchema,
  ToNumberSchema,
} from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({
    CreateLongCodeMessageRequest: CreateLongCodeMessageRequestSchema,
    CreateMessageRequest: CreateMessageRequestSchema,
    CreateNumberPoolMessageRequest: CreateNumberPoolMessageRequestSchema,
    CreateShortCodeMessageRequest: CreateShortCodeMessageRequestSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    OutboundMessagePayload: OutboundMessagePayloadSchema,
    ToNumber: ToNumberSchema,
  })
  .post('/messages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateMessageRequest',
    response: { 200: MessagesModel.createMessageResponse200, default: 'Errors' },
    detail: {
      tags: ['Messages'],
      summary: 'Send a message',
      description:
        'Send a message with a Phone Number, Alphanumeric Sender ID, Short Code or Number Pool.\n\nThis endpoint allows you to send a message with any messaging resource.\nCurrent messaging resources include: long-code, short-code, number-pool, and\nalphanumeric-sender-id.\n',
      operationId: 'createMessage',
      callbacks: {
        deliveryUpdate: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/OutboundMessageEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/messages/long_code', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateLongCodeMessageRequest',
    response: { 200: MessagesModel.createLongCodeMessageResponse200, default: 'Errors' },
    detail: {
      tags: ['Messages'],
      summary: 'Send a long code message',
      operationId: 'createLongCodeMessage',
      callbacks: {
        deliveryUpdate: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/OutboundMessageEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/messages/number_pool', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateNumberPoolMessageRequest',
    response: { 200: MessagesModel.createNumberPoolMessageResponse200, default: 'Errors' },
    detail: {
      tags: ['Messages'],
      summary: 'Send a message using number pool',
      operationId: 'createNumberPoolMessage',
      callbacks: {
        deliveryUpdate: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/OutboundMessageEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .post('/messages/short_code', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateShortCodeMessageRequest',
    response: { 200: MessagesModel.createShortCodeMessageResponse200, default: 'Errors' },
    detail: {
      tags: ['Messages'],
      summary: 'Send a short code message',
      operationId: 'createShortCodeMessage',
      callbacks: {
        deliveryUpdate: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/OutboundMessageEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .get('/messages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.retrieveMessageParams,
    response: { 200: MessagesModel.retrieveMessageResponse200, default: 'Errors' },
    detail: {
      tags: ['Messages'],
      summary: 'Retrieve a message',
      description:
        'Note: This API endpoint can only retrieve messages that are no older than 10 days since their creation. If you require messages older than this, please generate an [MDR report.](https://developers.telnyx.com/docs/api/v1/reports/MDR-Reports)',
      operationId: 'retrieveMessage',
    },
  })
