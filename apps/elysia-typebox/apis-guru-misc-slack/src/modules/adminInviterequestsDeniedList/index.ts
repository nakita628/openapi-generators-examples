import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminInviterequestsDeniedListModel } from './model'

export const adminInviterequestsDeniedList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.inviteRequests.denied.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminInviterequestsDeniedListModel.admin_inviteRequests_denied_listQuery,
    headers: AdminInviterequestsDeniedListModel.admin_inviteRequests_denied_listHeaders,
    response: {
      200: AdminInviterequestsDeniedListModel.admin_inviteRequests_denied_listResponse200,
      default: AdminInviterequestsDeniedListModel.admin_inviteRequests_denied_listResponsedefault,
    },
    detail: {
      tags: ['admin.inviteRequests.denied', 'admin'],
      description: 'List all denied workspace invite requests.',
      operationId: 'admin_inviteRequests_denied_list',
      security: [{ slackAuth: ['admin.invites:read'] }],
    },
  })
