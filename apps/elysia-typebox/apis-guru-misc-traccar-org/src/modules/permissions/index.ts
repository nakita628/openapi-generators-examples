import { Elysia, t } from 'elysia'
import { PermissionSchema } from '../../components/schemas'
import { PermissionsModel } from './model'

export const permissions = new Elysia()
  .model({ Permission: PermissionSchema })
  .post('/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Permission',
    response: { 200: 'Permission', 400: t.Void() },
    detail: {
      tags: ['Permissions'],
      summary: 'Link an Object to another Object',
      operationId: 'postPermissions',
    },
  })
  .delete('/permissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Permission',
    response: { 204: t.Void() },
    detail: {
      tags: ['Permissions'],
      summary: 'Unlink an Object from another Object',
      operationId: 'deletePermissions',
    },
  })
