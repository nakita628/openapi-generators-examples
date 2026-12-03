import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ConversationsKickModel } from './model'

export const conversationsKick = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/conversations.kick', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConversationsKickModel.conversations_kickHeaders,
    body: ConversationsKickModel.conversations_kickBody,
    response: {
      200: ConversationsKickModel.conversations_kickResponse200,
      default: ConversationsKickModel.conversations_kickResponsedefault,
    },
    detail: {
      tags: ['conversations'],
      description: 'Removes a user from a conversation.',
      operationId: 'conversations_kick',
      security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    },
  })
