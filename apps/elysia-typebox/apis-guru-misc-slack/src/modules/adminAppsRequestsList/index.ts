import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminAppsRequestsListModel } from './model'

export const adminAppsRequestsList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.apps.requests.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminAppsRequestsListModel.admin_apps_requests_listQuery,
    response: {
      200: AdminAppsRequestsListModel.admin_apps_requests_listResponse200,
      default: AdminAppsRequestsListModel.admin_apps_requests_listResponsedefault,
    },
    detail: {
      tags: ['admin.apps.requests', 'admin'],
      description: 'List app requests for a team/workspace.',
      operationId: 'admin_apps_requests_list',
      security: [{ slackAuth: ['admin.apps:read'] }],
    },
  })
