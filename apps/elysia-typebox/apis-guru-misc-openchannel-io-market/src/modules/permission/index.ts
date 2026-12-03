import { Elysia, t } from 'elysia'
import { PermissionModel } from './model'

export const permission = new Elysia()
  .get('/permission/apps/:appId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PermissionModel.getPermissionAppsByAppIdParams,
    query: PermissionModel.getPermissionAppsByAppIdQuery,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['permission : Add and remove permissions '],
      summary: "Returns permission that allows the app to access this user's data",
      operationId: 'getPermissionAppsByAppId',
    },
  })
  .post('/permission/apps/:appId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PermissionModel.postPermissionAppsByAppIdParams,
    query: PermissionModel.postPermissionAppsByAppIdQuery,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['permission : Add and remove permissions '],
      summary: "Adds permission to allow the app to access this user's data",
      operationId: 'postPermissionAppsByAppId',
    },
  })
  .delete('/permission/apps/:appId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PermissionModel.deletePermissionAppsByAppIdParams,
    query: PermissionModel.deletePermissionAppsByAppIdQuery,
    response: { 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['permission : Add and remove permissions '],
      summary: "Removes permission that allows the app to access this user's data",
      operationId: 'deletePermissionAppsByAppId',
    },
  })
