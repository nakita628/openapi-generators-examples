import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ConversationsCloseModel } from './model'

export const conversationsClose = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/conversations.close', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConversationsCloseModel.conversations_closeHeaders,
    body: ConversationsCloseModel.conversations_closeBody,
    response: {
      200: ConversationsCloseModel.conversations_closeResponse200,
      default: ConversationsCloseModel.conversations_closeResponsedefault,
    },
    detail: {
      tags: ['conversations'],
      description: 'Closes a direct message or multi-person direct message.',
      operationId: 'conversations_close',
      security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    },
  })
