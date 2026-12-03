import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminInviterequestsApproveModel } from './model'

export const adminInviterequestsApprove = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.inviteRequests.approve', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminInviterequestsApproveModel.admin_inviteRequests_approveHeaders,
    body: AdminInviterequestsApproveModel.admin_inviteRequests_approveBody,
    response: {
      200: AdminInviterequestsApproveModel.admin_inviteRequests_approveResponse200,
      default: AdminInviterequestsApproveModel.admin_inviteRequests_approveResponsedefault,
    },
    detail: {
      tags: ['admin.inviteRequests', 'admin'],
      description: 'Approve a workspace invite request.',
      operationId: 'admin_inviteRequests_approve',
      security: [{ slackAuth: ['admin.invites:write'] }],
    },
  })
