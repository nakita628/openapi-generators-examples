import { Elysia, t } from 'elysia'
import {
  ErrorModelSchema,
  LinkCollectionSchema,
  TagSchema,
  UserSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    ErrorModel: ErrorModelSchema,
    LinkCollection: LinkCollectionSchema,
    Tag: TagSchema,
    User: UserSchema,
  })
  .get('/User/:UserId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.GetUserParams,
    headers: UserModel.GetUserHeaders,
    response: {
      200: 'User',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['User'],
      summary: 'Gets the user object',
      description: 'Gets the user object for application',
      operationId: 'GetUser',
    },
  })
  .put('/User/:UserId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.PutUserParams,
    headers: UserModel.PutUserHeaders,
    response: {
      200: 'User',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['User'],
      summary: 'Puts user object',
      description: 'Puts the user object into the specified resource location',
      operationId: 'PutUser',
    },
  })
  .delete('/User/:UserId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.DeleteUserParams,
    headers: UserModel.DeleteUserHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['User'],
      summary: 'Deletes the user object',
      description: 'Deletes the user object from the application',
      operationId: 'DeleteUser',
    },
  })
  .patch('/User/:UserId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.PatchUserParams,
    headers: UserModel.PatchUserHeaders,
    response: {
      200: 'User',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['User'],
      summary: 'Patch user object',
      description: 'Patch the user object at the specified resource location',
      operationId: 'PatchUser',
    },
  })
  .get('/User/:UserId/Permissions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.GetUserPermissionsParams,
    headers: UserModel.GetUserPermissionsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Permission', 'User'],
      summary: 'Gets the user permissions',
      description: 'Gets the user permission instances',
      operationId: 'GetUserPermissions',
    },
  })
  .get('/User/:UserId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.GetTagFromUserParams,
    headers: UserModel.GetTagFromUserHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'User'],
      summary: 'Get user tag',
      description: 'Gets a tag from the user',
      operationId: 'GetTagFromUser',
    },
  })
  .put('/User/:UserId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.PutUserTagParams,
    headers: UserModel.PutUserTagHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'User'],
      summary: 'Insert user tag',
      description: 'Inserts a tag on the user',
      operationId: 'PutUserTag',
    },
  })
  .delete('/User/:UserId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.DeleteUserTagParams,
    headers: UserModel.DeleteUserTagHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'User'],
      summary: 'Delete user tag',
      description: 'Deletes a tag from the user',
      operationId: 'DeleteUserTag',
    },
  })
  .get('/User/:UserId/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.GetTagsFromUserParams,
    headers: UserModel.GetTagsFromUserHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'User'],
      summary: 'Get tags from user',
      description: 'Gets all tags from the user',
      operationId: 'GetTagsFromUser',
    },
  })
