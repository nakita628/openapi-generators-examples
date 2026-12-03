import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminAppsApprovedListModel } from './model'

export const adminAppsApprovedList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.apps.approved.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminAppsApprovedListModel.admin_apps_approved_listQuery,
    response: {
      200: AdminAppsApprovedListModel.admin_apps_approved_listResponse200,
      default: AdminAppsApprovedListModel.admin_apps_approved_listResponsedefault,
    },
    detail: {
      tags: ['admin.apps.approved', 'admin'],
      description: 'List approved apps for an org or workspace.',
      operationId: 'admin_apps_approved_list',
      security: [{ slackAuth: ['admin.apps:read'] }],
    },
  })
