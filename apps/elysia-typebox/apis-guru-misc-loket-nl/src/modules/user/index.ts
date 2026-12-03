import { Elysia, t } from 'elysia'
import { UserModel } from './model'

export const user = new Elysia()
  .get('/user', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GetUserByTokenHeaders,
    response: {
      200: t.Void(),
      400: UserModel.GetUserByTokenResponse400,
      401: UserModel.GetUserByTokenResponse401,
      403: UserModel.GetUserByTokenResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User'],
      summary: 'Get current user',
      description: '__Activity name:__ GetUserByToken\n    \n\nProperties of the current user.\n',
      operationId: 'GetUserByToken',
    },
  })
  .put('/user', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.PutUserByTokenHeaders,
    response: {
      200: t.Void(),
      400: UserModel.PutUserByTokenResponse400,
      401: UserModel.PutUserByTokenResponse401,
      403: UserModel.PutUserByTokenResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User'],
      summary: 'Edit current user',
      description:
        '__Activity name:__ PutUserByToken\n    \n\nEdit some of the properties of the current user. Metadata can be acquired by adding /metadata to the path.\n',
      operationId: 'PutUserByToken',
    },
  })
  .get('/user/filtersettings/:employerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.GetUserFilterSettingsByEmployerIdParams,
    headers: UserModel.GetUserFilterSettingsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: UserModel.GetUserFilterSettingsByEmployerIdResponse400,
      401: UserModel.GetUserFilterSettingsByEmployerIdResponse401,
      403: UserModel.GetUserFilterSettingsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User filter settings'],
      summary: 'Get user filter settings',
      description:
        '__Activity name:__ GetUserFilterSettingsByEmployerId\n    \n\nThe User Filter settings for the current user for the employer. These settings are used by the backend to automaticaly filter the list of employments. \n',
      operationId: 'GetUserFilterSettingsByEmployerId',
    },
  })
  .put('/user/filtersettings/:employerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserModel.PutUserFilterSettingsByEmployerIdParams,
    headers: UserModel.PutUserFilterSettingsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: UserModel.PutUserFilterSettingsByEmployerIdResponse400,
      401: UserModel.PutUserFilterSettingsByEmployerIdResponse401,
      403: UserModel.PutUserFilterSettingsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User filter settings'],
      summary: 'Edit the user filter settings',
      description:
        '__Activity name:__ PutUserFilterSettingsByEmployerId\n    \n\nEdit the filter settings for the current user for the employer.\n\nMetadata can be acquired by adding /metadata to the path.\n',
      operationId: 'PutUserFilterSettingsByEmployerId',
    },
  })
  .get('/user/photo', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.GetUserPhotoByTokenHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: UserModel.GetUserPhotoByTokenResponse401,
      403: UserModel.GetUserPhotoByTokenResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User'],
      summary: 'Photo of an user',
      description:
        '__Activity name :__ GetUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n',
      operationId: 'GetUserPhotoByToken',
    },
  })
  .post('/user/photo', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.PostUserPhotoByTokenHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: UserModel.PostUserPhotoByTokenResponse401,
      403: UserModel.PostUserPhotoByTokenResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User'],
      summary: 'Post user photo',
      description:
        '__Activity name :__ PostUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n',
      operationId: 'PostUserPhotoByToken',
    },
  })
  .delete('/user/photo', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: UserModel.DeleteUserPhotoByTokenHeaders,
    response: {
      200: UserModel.DeleteUserPhotoByTokenResponse200,
      400: UserModel.DeleteUserPhotoByTokenResponse400,
      401: UserModel.DeleteUserPhotoByTokenResponse401,
      403: UserModel.DeleteUserPhotoByTokenResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User'],
      summary: 'Delete user photo',
      description:
        '__Activity name :__ DeleteUserPhotoByToken\n\nPhoto of the user to use as an avatar/profile picture\n',
      operationId: 'DeleteUserPhotoByToken',
    },
  })
