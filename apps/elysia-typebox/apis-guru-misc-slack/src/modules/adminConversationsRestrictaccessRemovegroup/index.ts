import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsRestrictaccessRemovegroupModel } from './model'

export const adminConversationsRestrictaccessRemovegroup = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.conversations.restrictAccess.removeGroup', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminConversationsRestrictaccessRemovegroupModel.admin_conversations_restrictAccess_removeGroupBody,
    response: {
      200: AdminConversationsRestrictaccessRemovegroupModel.admin_conversations_restrictAccess_removeGroupResponse200,
      default:
        AdminConversationsRestrictaccessRemovegroupModel.admin_conversations_restrictAccess_removeGroupResponsedefault,
    },
    detail: {
      tags: ['admin.conversations.restrictAccess', 'admin'],
      description: 'Remove a linked IDP group linked from a private channel',
      operationId: 'admin_conversations_restrictAccess_removeGroup',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
