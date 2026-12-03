import { Elysia, t } from 'elysia'
import {
  MessageCommentEntitySchema,
  MessageCommentReactionEntitySchema,
} from '../../components/schemas'
import { MessageCommentsModel } from './model'

export const messageComments = new Elysia()
  .model({
    MessageCommentEntity: MessageCommentEntitySchema,
    MessageCommentReactionEntity: MessageCommentReactionEntitySchema,
  })
  .get('/message_comments', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessageCommentsModel.GetMessageCommentsQuery,
    response: {
      200: MessageCommentsModel.GetMessageCommentsResponse200,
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
      tags: ['message_comments'],
      summary: 'List Message Comments',
      description: 'List Message Comments',
      operationId: 'GetMessageComments',
    },
  })
  .post('/message_comments', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessageCommentsModel.PostMessageCommentsBody,
    response: {
      201: 'MessageCommentEntity',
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
      tags: ['message_comments'],
      summary: 'Create Message Comment',
      description: 'Create Message Comment',
      operationId: 'PostMessageComments',
    },
  })
  .get('/message_comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessageCommentsModel.GetMessageCommentsIdParams,
    response: {
      200: 'MessageCommentEntity',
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
      tags: ['message_comments'],
      summary: 'Show Message Comment',
      description: 'Show Message Comment',
      operationId: 'GetMessageCommentsId',
    },
  })
  .delete('/message_comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessageCommentsModel.DeleteMessageCommentsIdParams,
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
      tags: ['message_comments'],
      summary: 'Delete Message Comment',
      description: 'Delete Message Comment',
      operationId: 'DeleteMessageCommentsId',
    },
  })
  .patch('/message_comments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessageCommentsModel.PatchMessageCommentsIdParams,
    body: MessageCommentsModel.PatchMessageCommentsIdBody,
    response: {
      200: 'MessageCommentEntity',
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
      tags: ['message_comments'],
      summary: 'Update Message Comment',
      description: 'Update Message Comment',
      operationId: 'PatchMessageCommentsId',
    },
  })
