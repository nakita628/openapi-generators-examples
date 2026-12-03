import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminInviterequestsDenyModel } from './model'

export const adminInviterequestsDeny = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.inviteRequests.deny', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminInviterequestsDenyModel.admin_inviteRequests_denyHeaders,
    body: AdminInviterequestsDenyModel.admin_inviteRequests_denyBody,
    response: {
      200: AdminInviterequestsDenyModel.admin_inviteRequests_denyResponse200,
      default: AdminInviterequestsDenyModel.admin_inviteRequests_denyResponsedefault,
    },
    detail: {
      tags: ['admin.inviteRequests', 'admin'],
      description: 'Deny a workspace invite request.',
      operationId: 'admin_inviteRequests_deny',
      security: [{ slackAuth: ['admin.invites:write'] }],
    },
  })
