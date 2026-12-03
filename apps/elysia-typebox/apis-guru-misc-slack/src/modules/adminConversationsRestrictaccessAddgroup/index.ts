import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsRestrictaccessAddgroupModel } from './model'

export const adminConversationsRestrictaccessAddgroup = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.conversations.restrictAccess.addGroup', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminConversationsRestrictaccessAddgroupModel.admin_conversations_restrictAccess_addGroupBody,
    response: {
      200: AdminConversationsRestrictaccessAddgroupModel.admin_conversations_restrictAccess_addGroupResponse200,
      default:
        AdminConversationsRestrictaccessAddgroupModel.admin_conversations_restrictAccess_addGroupResponsedefault,
    },
    detail: {
      tags: ['admin.conversations.restrictAccess', 'admin'],
      description: 'Add an allowlist of IDP groups for accessing a channel',
      operationId: 'admin_conversations_restrictAccess_addGroup',
      security: [{ slackAuth: ['admin.conversations:write'] }],
    },
  })
