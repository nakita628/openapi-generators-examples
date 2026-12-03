import { Elysia, t } from 'elysia'
import { UsersModel } from './model'

export const users = new Elysia()
  .get('/users/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUsernameParams,
    response: { 200: UsersModel.getUsersByUsernameResponse200 },
    detail: { tags: [], operationId: 'getUsersByUsername' },
  })
  .get('/users/:username/photo', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getPhotoParams,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'getPhoto' },
  })
