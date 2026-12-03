import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminInviterequestsListModel } from './model'

export const adminInviterequestsList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.inviteRequests.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminInviterequestsListModel.admin_inviteRequests_listQuery,
    headers: AdminInviterequestsListModel.admin_inviteRequests_listHeaders,
    response: {
      200: AdminInviterequestsListModel.admin_inviteRequests_listResponse200,
      default: AdminInviterequestsListModel.admin_inviteRequests_listResponsedefault,
    },
    detail: {
      tags: ['admin.inviteRequests', 'admin'],
      description: 'List all pending workspace invite requests.',
      operationId: 'admin_inviteRequests_list',
      security: [{ slackAuth: ['admin.invites:read'] }],
    },
  })
