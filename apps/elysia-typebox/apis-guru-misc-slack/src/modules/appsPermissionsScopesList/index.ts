import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsScopesSchema } from '../../components/schemas'
import { AppsPermissionsScopesListModel } from './model'

export const appsPermissionsScopesList = new Elysia()
  .model({
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    ObjsScopes: ObjsScopesSchema,
  })
  .get('/apps.permissions.scopes.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsPermissionsScopesListModel.apps_permissions_scopes_listQuery,
    response: {
      200: AppsPermissionsScopesListModel.apps_permissions_scopes_listResponse200,
      default: AppsPermissionsScopesListModel.apps_permissions_scopes_listResponsedefault,
    },
    detail: {
      tags: ['apps.permissions.scopes', 'apps'],
      description: 'Returns list of scopes this app has on a team.',
      operationId: 'apps_permissions_scopes_list',
      security: [{ slackAuth: ['none'] }],
    },
  })
