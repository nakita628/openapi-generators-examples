import { Elysia } from 'elysia'
import { UserModel } from './model'

export const user = new Elysia().get('/user/:id', ({ params }) => { throw new Error('Not implemented') }, {
  params: UserModel.getUserParams,
  response: { 200: UserModel.getUserResponse200, default: UserModel.getUserResponsedefault },
  detail: {
    tags: ['User'],
    summary: 'User Information',
    description: 'Provides information about the user with the given ID.',
    operationId: 'getUser',
  },
})
