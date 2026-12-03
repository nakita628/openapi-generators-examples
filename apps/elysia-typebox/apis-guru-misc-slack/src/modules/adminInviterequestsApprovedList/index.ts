import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminInviterequestsApprovedListModel } from './model'

export const adminInviterequestsApprovedList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.inviteRequests.approved.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminInviterequestsApprovedListModel.admin_inviteRequests_approved_listQuery,
    headers: AdminInviterequestsApprovedListModel.admin_inviteRequests_approved_listHeaders,
    response: {
      200: AdminInviterequestsApprovedListModel.admin_inviteRequests_approved_listResponse200,
      default:
        AdminInviterequestsApprovedListModel.admin_inviteRequests_approved_listResponsedefault,
    },
    detail: {
      tags: ['admin.inviteRequests.approved', 'admin'],
      description: 'List all approved workspace invite requests.',
      operationId: 'admin_inviteRequests_approved_list',
      security: [{ slackAuth: ['admin.invites:read'] }],
    },
  })
