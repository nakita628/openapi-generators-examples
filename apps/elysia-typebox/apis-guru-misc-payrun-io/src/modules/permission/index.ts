import { Elysia, t } from 'elysia'
import {
  ErrorModelSchema,
  LinkCollectionSchema,
  PermissionSchema,
  TagSchema,
} from '../../components/schemas'
import { PermissionModel } from './model'

export const permission = new Elysia()
  .model({
    ErrorModel: ErrorModelSchema,
    LinkCollection: LinkCollectionSchema,
    Permission: PermissionSchema,
    Tag: TagSchema,
  })
  .get('/Permission/:PermissionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PermissionModel.GetPermissionParams,
    headers: PermissionModel.GetPermissionHeaders,
    response: {
      200: 'Permission',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Permission'],
      summary: 'Gets the permission object',
      description: 'Gets the permission object for application',
      operationId: 'GetPermission',
    },
  })
  .put('/Permission/:PermissionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PermissionModel.PutPermissionParams,
    headers: PermissionModel.PutPermissionHeaders,
    response: {
      200: 'Permission',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Permission'],
      summary: 'Puts permisson object',
      description: 'Puts the permission object into the specified resource location',
      operationId: 'PutPermission',
    },
  })
  .delete('/Permission/:PermissionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PermissionModel.DeletePermissionParams,
    headers: PermissionModel.DeletePermissionHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Permission'],
      summary: 'Deletes the permission object',
      description: 'Deletes the permission object from the application',
      operationId: 'DeletePermission',
    },
  })
  .patch('/Permission/:PermissionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PermissionModel.PatchPermissionParams,
    headers: PermissionModel.PatchPermissionHeaders,
    response: {
      200: 'Permission',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Permission'],
      summary: 'Patch permission object',
      description: 'Patch the permission object at the specified resource location',
      operationId: 'PatchPermission',
    },
  })
  .get('/Permission/:PermissionId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PermissionModel.GetTagFromPermissionParams,
    headers: PermissionModel.GetTagFromPermissionHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'Permission'],
      summary: 'Get Permission tag',
      description: 'Gets a tag from the Permission',
      operationId: 'GetTagFromPermission',
    },
  })
  .put('/Permission/:PermissionId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PermissionModel.PutPermissionTagParams,
    headers: PermissionModel.PutPermissionTagHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'Permission'],
      summary: 'Insert Permission tag',
      description: 'Inserts a tag on the Permission',
      operationId: 'PutPermissionTag',
    },
  })
  .delete('/Permission/:PermissionId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PermissionModel.DeletePermissionTagParams,
    headers: PermissionModel.DeletePermissionTagHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'Permission'],
      summary: 'Delete Permission tag',
      description: 'Deletes a tag from the Permission',
      operationId: 'DeletePermissionTag',
    },
  })
  .get('/Permission/:PermissionId/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PermissionModel.GetTagsFromPermissionParams,
    headers: PermissionModel.GetTagsFromPermissionHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'Permission'],
      summary: 'Get tags from Permission',
      description: 'Gets all tags from the Permission',
      operationId: 'GetTagsFromPermission',
    },
  })
