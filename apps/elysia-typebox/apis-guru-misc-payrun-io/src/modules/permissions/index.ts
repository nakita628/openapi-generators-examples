import { Elysia } from 'elysia'
import { ErrorModelSchema, LinkSchema, LinkCollectionSchema } from '../../components/schemas'
import { PermissionsModel } from './model'

export const permissions = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, Link: LinkSchema, LinkCollection: LinkCollectionSchema })
  .get('/Permissions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PermissionsModel.GetPermissionsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Permission'],
      summary: 'Gets all permission objects',
      description: 'Gets all permission objects for application',
      operationId: 'GetPermissions',
    },
  })
  .post('/Permissions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PermissionsModel.PostPermissionHeaders,
    response: {
      200: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Permission'],
      summary: 'Post permisson object',
      description: 'Post the new permission object into the application',
      operationId: 'PostPermission',
    },
  })
  .get('/Permissions/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PermissionsModel.GetAllPermissionsWithTagParams,
    headers: PermissionsModel.GetAllPermissionsWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'Permission'],
      summary: 'Get links to tagged Permissions',
      description: 'Gets the Permissions with the specified tag',
      operationId: 'GetAllPermissionsWithTag',
    },
  })
  .get('/Permissions/Tags', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PermissionsModel.GetAllPermissionTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'Permission'],
      summary: 'Get all Permission tags',
      description: 'Get all tags from all Permissions',
      operationId: 'GetAllPermissionTags',
    },
  })
