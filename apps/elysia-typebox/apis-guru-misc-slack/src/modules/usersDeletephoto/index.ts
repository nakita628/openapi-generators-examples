import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { UsersDeletephotoModel } from './model'

export const usersDeletephoto = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/users.deletePhoto', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersDeletephotoModel.users_deletePhotoBody,
    response: {
      200: UsersDeletephotoModel.users_deletePhotoResponse200,
      default: UsersDeletephotoModel.users_deletePhotoResponsedefault,
    },
    detail: {
      tags: ['users'],
      description: 'Delete the user profile photo',
      operationId: 'users_deletePhoto',
      security: [{ slackAuth: ['users.profile:write'] }],
    },
  })
