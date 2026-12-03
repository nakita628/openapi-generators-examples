import { Elysia, t } from 'elysia'
import {
  MessageCommentEntitySchema,
  MessageCommentReactionEntitySchema,
  MessageEntitySchema,
} from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({
    MessageCommentEntity: MessageCommentEntitySchema,
    MessageCommentReactionEntity: MessageCommentReactionEntitySchema,
    MessageEntity: MessageEntitySchema,
  })
  .get('/messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessagesModel.GetMessagesQuery,
    response: {
      200: MessagesModel.GetMessagesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['messages'],
      summary: 'List Messages',
      description: 'List Messages',
      operationId: 'GetMessages',
    },
  })
  .post('/messages', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessagesModel.PostMessagesBody,
    response: {
      201: 'MessageEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['messages'],
      summary: 'Create Message',
      description: 'Create Message',
      operationId: 'PostMessages',
    },
  })
  .get('/messages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.GetMessagesIdParams,
    response: {
      200: 'MessageEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['messages'],
      summary: 'Show Message',
      description: 'Show Message',
      operationId: 'GetMessagesId',
    },
  })
  .delete('/messages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.DeleteMessagesIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['messages'],
      summary: 'Delete Message',
      description: 'Delete Message',
      operationId: 'DeleteMessagesId',
    },
  })
  .patch('/messages/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.PatchMessagesIdParams,
    body: MessagesModel.PatchMessagesIdBody,
    response: {
      200: 'MessageEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['messages'],
      summary: 'Update Message',
      description: 'Update Message',
      operationId: 'PatchMessagesId',
    },
  })
