import { Elysia } from 'elysia'
import { ErrorSchema, UserSchema } from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({ Error: ErrorSchema, User: UserSchema })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User', 403: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Get the authorised user',
      description: 'Gets the user that corresponds to the access token used in the request.',
      operationId: 'getMe',
    },
  })
