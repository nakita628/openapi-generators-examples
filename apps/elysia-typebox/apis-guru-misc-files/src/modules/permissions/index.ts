import { Elysia, t } from 'elysia'
import { PermissionEntitySchema } from '../../components/schemas'
import { PermissionsModel } from './model'

export const permissions = new Elysia()
  .model({ PermissionEntity: PermissionEntitySchema })
  .get('/permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: PermissionsModel.GetPermissionsQuery,
    response: {
      200: PermissionsModel.GetPermissionsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['permissions'],
      summary: 'List Permissions',
      description: 'List Permissions',
      operationId: 'GetPermissions',
    },
  })
  .post('/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: PermissionsModel.PostPermissionsBody,
    response: {
      201: 'PermissionEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['permissions'],
      summary: 'Create Permission',
      description: 'Create Permission',
      operationId: 'PostPermissions',
    },
  })
  .delete('/permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PermissionsModel.DeletePermissionsIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['permissions'],
      summary: 'Delete Permission',
      description: 'Delete Permission',
      operationId: 'DeletePermissionsId',
    },
  })
