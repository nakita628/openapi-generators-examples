import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { UsersSetphotoModel } from './model'

export const usersSetphoto = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/users.setPhoto', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersSetphotoModel.users_setPhotoBody,
    response: {
      200: UsersSetphotoModel.users_setPhotoResponse200,
      default: UsersSetphotoModel.users_setPhotoResponsedefault,
    },
    detail: {
      tags: ['users'],
      description: 'Set the user profile photo',
      operationId: 'users_setPhoto',
      security: [{ slackAuth: ['users.profile:write'] }],
    },
  })
