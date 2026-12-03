import { Elysia, t } from 'elysia'
import { MessageCommentReactionEntitySchema } from '../../components/schemas'
import { MessageCommentReactionsModel } from './model'

export const messageCommentReactions = new Elysia()
  .model({ MessageCommentReactionEntity: MessageCommentReactionEntitySchema })
  .get('/message_comment_reactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessageCommentReactionsModel.GetMessageCommentReactionsQuery,
    response: {
      200: MessageCommentReactionsModel.GetMessageCommentReactionsResponse200,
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
      tags: ['message_comment_reactions'],
      summary: 'List Message Comment Reactions',
      description: 'List Message Comment Reactions',
      operationId: 'GetMessageCommentReactions',
    },
  })
  .post('/message_comment_reactions', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessageCommentReactionsModel.PostMessageCommentReactionsBody,
    response: {
      201: 'MessageCommentReactionEntity',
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
      tags: ['message_comment_reactions'],
      summary: 'Create Message Comment Reaction',
      description: 'Create Message Comment Reaction',
      operationId: 'PostMessageCommentReactions',
    },
  })
  .get('/message_comment_reactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessageCommentReactionsModel.GetMessageCommentReactionsIdParams,
    response: {
      200: 'MessageCommentReactionEntity',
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
      tags: ['message_comment_reactions'],
      summary: 'Show Message Comment Reaction',
      description: 'Show Message Comment Reaction',
      operationId: 'GetMessageCommentReactionsId',
    },
  })
  .delete('/message_comment_reactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessageCommentReactionsModel.DeleteMessageCommentReactionsIdParams,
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
      tags: ['message_comment_reactions'],
      summary: 'Delete Message Comment Reaction',
      description: 'Delete Message Comment Reaction',
      operationId: 'DeleteMessageCommentReactionsId',
    },
  })
