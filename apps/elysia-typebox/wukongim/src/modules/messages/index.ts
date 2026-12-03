import { Elysia } from 'elysia'
import {
  MessageEventKeyMetaSchema,
  MessageEventMetaSchema,
  MessageEventSyncHintSchema,
  MessageHeaderSchema,
  MessageResponseSchema,
  MessagesSearchRequestSchema,
} from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({
    MessageEventKeyMeta: MessageEventKeyMetaSchema,
    MessageEventMeta: MessageEventMetaSchema,
    MessageEventSyncHint: MessageEventSyncHintSchema,
    MessageHeader: MessageHeaderSchema,
    MessageResponse: MessageResponseSchema,
    MessagesSearchRequest: MessagesSearchRequestSchema,
  })
  .post('/messages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessagesSearchRequest',
    response: { 200: MessagesModel.postMessagesResponse200 },
    detail: {
      tags: ['Message'],
      summary: 'Search Messages',
      description: 'Search for multiple messages',
      operationId: 'postMessages',
    },
  })
