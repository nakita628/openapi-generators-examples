import { Elysia } from 'elysia'
import {
  ActionSchema,
  ActionCollectionSchema,
  CollectionInfoSchema,
  ErrorSchema,
} from '../../components/schemas'
import { PermissionsModel } from './model'

export const permissions = new Elysia()
  .model({
    Action: ActionSchema,
    ActionCollection: ActionCollectionSchema,
    CollectionInfo: CollectionInfoSchema,
    Error: ErrorSchema,
  })
  .get('/permissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: PermissionsModel.get_permissionsQuery,
    response: { 200: 'ActionCollection', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Permission'],
      summary: 'List permissions',
      description: 'Get a list of permissions.\n\n*New in version 2.1.0*\n',
      operationId: 'get_permissions',
    },
  })
