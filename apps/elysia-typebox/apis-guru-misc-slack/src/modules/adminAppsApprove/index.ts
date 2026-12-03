import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminAppsApproveModel } from './model'

export const adminAppsApprove = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.apps.approve', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminAppsApproveModel.admin_apps_approveHeaders,
    body: AdminAppsApproveModel.admin_apps_approveBody,
    response: {
      200: AdminAppsApproveModel.admin_apps_approveResponse200,
      default: AdminAppsApproveModel.admin_apps_approveResponsedefault,
    },
    detail: {
      tags: ['admin.apps', 'admin'],
      description: 'Approve an app for installation on a workspace.',
      operationId: 'admin_apps_approve',
      security: [{ slackAuth: ['admin.apps:write'] }],
    },
  })
