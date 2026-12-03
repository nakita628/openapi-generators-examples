import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ConversationsLeaveModel } from './model'

export const conversationsLeave = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/conversations.leave', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConversationsLeaveModel.conversations_leaveHeaders,
    body: ConversationsLeaveModel.conversations_leaveBody,
    response: {
      200: ConversationsLeaveModel.conversations_leaveResponse200,
      default: ConversationsLeaveModel.conversations_leaveResponsedefault,
    },
    detail: {
      tags: ['conversations'],
      description: 'Leaves a conversation.',
      operationId: 'conversations_leave',
      security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    },
  })
