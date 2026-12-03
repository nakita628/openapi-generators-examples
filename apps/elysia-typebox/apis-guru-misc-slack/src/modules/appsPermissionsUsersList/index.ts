import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AppsPermissionsUsersListModel } from './model'

export const appsPermissionsUsersList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/apps.permissions.users.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsPermissionsUsersListModel.apps_permissions_users_listQuery,
    response: {
      200: AppsPermissionsUsersListModel.apps_permissions_users_listResponse200,
      default: AppsPermissionsUsersListModel.apps_permissions_users_listResponsedefault,
    },
    detail: {
      tags: ['apps.permissions.users', 'apps'],
      description: 'Returns list of user grants and corresponding scopes this app has on a team.',
      operationId: 'apps_permissions_users_list',
      security: [{ slackAuth: ['none'] }],
    },
  })
