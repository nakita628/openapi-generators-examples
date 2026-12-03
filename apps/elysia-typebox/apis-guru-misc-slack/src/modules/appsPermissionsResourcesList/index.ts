import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AppsPermissionsResourcesListModel } from './model'

export const appsPermissionsResourcesList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/apps.permissions.resources.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsPermissionsResourcesListModel.apps_permissions_resources_listQuery,
    response: {
      200: AppsPermissionsResourcesListModel.apps_permissions_resources_listResponse200,
      default: AppsPermissionsResourcesListModel.apps_permissions_resources_listResponsedefault,
    },
    detail: {
      tags: ['apps.permissions.resources', 'apps'],
      description: 'Returns list of resource grants this app has on a team.',
      operationId: 'apps_permissions_resources_list',
      security: [{ slackAuth: ['none'] }],
    },
  })
