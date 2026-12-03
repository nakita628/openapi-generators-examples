import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AppsPermissionsRequestModel } from './model'

export const appsPermissionsRequest = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/apps.permissions.request', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsPermissionsRequestModel.apps_permissions_requestQuery,
    response: {
      200: AppsPermissionsRequestModel.apps_permissions_requestResponse200,
      default: AppsPermissionsRequestModel.apps_permissions_requestResponsedefault,
    },
    detail: {
      tags: ['apps.permissions', 'apps'],
      description: 'Allows an app to request additional scopes',
      operationId: 'apps_permissions_request',
      security: [{ slackAuth: ['none'] }],
    },
  })
