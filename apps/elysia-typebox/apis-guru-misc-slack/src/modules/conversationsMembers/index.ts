import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../../components/schemas'
import { ConversationsMembersModel } from './model'

export const conversationsMembers = new Elysia()
  .model({
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsUserId: DefsUserIdSchema,
  })
  .get('/conversations.members', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsMembersModel.conversations_membersQuery,
    response: {
      200: ConversationsMembersModel.conversations_membersResponse200,
      default: ConversationsMembersModel.conversations_membersResponsedefault,
    },
    detail: {
      tags: ['conversations'],
      description: 'Retrieve members of a conversation.',
      operationId: 'conversations_members',
      security: [{ slackAuth: ['channels:read', 'groups:read', 'im:read', 'mpim:read'] }],
    },
  })
