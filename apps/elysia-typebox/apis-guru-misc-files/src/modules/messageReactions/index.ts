import { Elysia, t } from 'elysia'
import { MessageReactionEntitySchema } from '../../components/schemas'
import { MessageReactionsModel } from './model'

export const messageReactions = new Elysia()
  .model({ MessageReactionEntity: MessageReactionEntitySchema })
  .get('/message_reactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessageReactionsModel.GetMessageReactionsQuery,
    response: {
      200: MessageReactionsModel.GetMessageReactionsResponse200,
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
      tags: ['message_reactions'],
      summary: 'List Message Reactions',
      description: 'List Message Reactions',
      operationId: 'GetMessageReactions',
    },
  })
  .post('/message_reactions', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessageReactionsModel.PostMessageReactionsBody,
    response: {
      201: 'MessageReactionEntity',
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
      tags: ['message_reactions'],
      summary: 'Create Message Reaction',
      description: 'Create Message Reaction',
      operationId: 'PostMessageReactions',
    },
  })
  .get('/message_reactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessageReactionsModel.GetMessageReactionsIdParams,
    response: {
      200: 'MessageReactionEntity',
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
      tags: ['message_reactions'],
      summary: 'Show Message Reaction',
      description: 'Show Message Reaction',
      operationId: 'GetMessageReactionsId',
    },
  })
  .delete('/message_reactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessageReactionsModel.DeleteMessageReactionsIdParams,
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
      tags: ['message_reactions'],
      summary: 'Delete Message Reaction',
      description: 'Delete Message Reaction',
      operationId: 'DeleteMessageReactionsId',
    },
  })
