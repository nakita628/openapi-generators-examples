import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminAppsRestrictedListModel } from './model'

export const adminAppsRestrictedList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.apps.restricted.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminAppsRestrictedListModel.admin_apps_restricted_listQuery,
    response: {
      200: AdminAppsRestrictedListModel.admin_apps_restricted_listResponse200,
      default: AdminAppsRestrictedListModel.admin_apps_restricted_listResponsedefault,
    },
    detail: {
      tags: ['admin.apps.restricted', 'admin'],
      description: 'List restricted apps for an org or workspace.',
      operationId: 'admin_apps_restricted_list',
      security: [{ slackAuth: ['admin.apps:read'] }],
    },
  })
