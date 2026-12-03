import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ConversationsUnarchiveModel } from './model'

export const conversationsUnarchive = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/conversations.unarchive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConversationsUnarchiveModel.conversations_unarchiveHeaders,
    body: ConversationsUnarchiveModel.conversations_unarchiveBody,
    response: {
      200: ConversationsUnarchiveModel.conversations_unarchiveResponse200,
      default: ConversationsUnarchiveModel.conversations_unarchiveResponsedefault,
    },
    detail: {
      tags: ['conversations'],
      description: 'Reverses conversation archival.',
      operationId: 'conversations_unarchive',
      security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    },
  })
