import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ConversationsArchiveModel } from './model'

export const conversationsArchive = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/conversations.archive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConversationsArchiveModel.conversations_archiveHeaders,
    body: ConversationsArchiveModel.conversations_archiveBody,
    response: {
      200: ConversationsArchiveModel.conversations_archiveResponse200,
      default: ConversationsArchiveModel.conversations_archiveResponsedefault,
    },
    detail: {
      tags: ['conversations'],
      description: 'Archives a conversation.',
      operationId: 'conversations_archive',
      security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    },
  })
