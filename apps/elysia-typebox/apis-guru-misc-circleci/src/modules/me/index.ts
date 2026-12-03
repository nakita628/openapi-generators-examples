import { Elysia } from 'elysia'
import { UserSchema } from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({ User: UserSchema })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User' },
    detail: {
      tags: [],
      description: 'Provides information about the signed in user.\n',
      operationId: 'getMe',
    },
  })
