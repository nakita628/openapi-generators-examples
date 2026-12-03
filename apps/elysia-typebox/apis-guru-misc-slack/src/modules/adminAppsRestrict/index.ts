import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminAppsRestrictModel } from './model'

export const adminAppsRestrict = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.apps.restrict', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminAppsRestrictModel.admin_apps_restrictHeaders,
    body: AdminAppsRestrictModel.admin_apps_restrictBody,
    response: {
      200: AdminAppsRestrictModel.admin_apps_restrictResponse200,
      default: AdminAppsRestrictModel.admin_apps_restrictResponsedefault,
    },
    detail: {
      tags: ['admin.apps', 'admin'],
      description: 'Restrict an app for installation on a workspace.',
      operationId: 'admin_apps_restrict',
      security: [{ slackAuth: ['admin.apps:write'] }],
    },
  })
