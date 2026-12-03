import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminConversationsRestrictaccessListgroupsModel } from './model'

export const adminConversationsRestrictaccessListgroups = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.conversations.restrictAccess.listGroups', ({ query }) => { throw new Error('Not implemented') }, {
    query:
      AdminConversationsRestrictaccessListgroupsModel.admin_conversations_restrictAccess_listGroupsQuery,
    response: {
      200: AdminConversationsRestrictaccessListgroupsModel.admin_conversations_restrictAccess_listGroupsResponse200,
      default:
        AdminConversationsRestrictaccessListgroupsModel.admin_conversations_restrictAccess_listGroupsResponsedefault,
    },
    detail: {
      tags: ['admin.conversations.restrictAccess', 'admin'],
      description: 'List all IDP Groups linked to a channel',
      operationId: 'admin_conversations_restrictAccess_listGroups',
      security: [{ slackAuth: ['admin.conversations:read'] }],
    },
  })
