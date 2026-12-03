import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AppsPermissionsUsersRequestModel } from './model'

export const appsPermissionsUsersRequest = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/apps.permissions.users.request', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsPermissionsUsersRequestModel.apps_permissions_users_requestQuery,
    response: {
      200: AppsPermissionsUsersRequestModel.apps_permissions_users_requestResponse200,
      default: AppsPermissionsUsersRequestModel.apps_permissions_users_requestResponsedefault,
    },
    detail: {
      tags: ['apps.permissions.users', 'apps'],
      description:
        'Enables an app to trigger a permissions modal to grant an app access to a user access scope.',
      operationId: 'apps_permissions_users_request',
      security: [{ slackAuth: ['none'] }],
    },
  })
