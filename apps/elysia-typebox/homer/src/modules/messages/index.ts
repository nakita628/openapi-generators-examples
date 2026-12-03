import { Elysia } from 'elysia'
import {
  DataHeaderSchema,
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  MessageSchema,
  MessageDecodedSchema,
  MessageDecodedResponseSchema,
  MessageResponseSchema,
  MetaSchema,
  PaginationSchema,
  ProtocolHeaderSchema,
} from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({
    DataHeader: DataHeaderSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    Message: MessageSchema,
    MessageDecoded: MessageDecodedSchema,
    MessageDecodedResponse: MessageDecodedResponseSchema,
    MessageResponse: MessageResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
    ProtocolHeader: ProtocolHeaderSchema,
  })
  .get('/messages/:messageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.messagesGetParams,
    response: {
      200: 'MessageResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Transactions'], summary: 'Message by ID', operationId: 'messagesGet' },
  })
  .get('/messages/:messageId/decoded', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.messagesGetDecodedParams,
    response: {
      200: 'MessageDecodedResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'Decoded message',
      operationId: 'messagesGetDecoded',
    },
  })
