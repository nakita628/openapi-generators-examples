import { Elysia } from 'elysia'
import { ErrorSchema, ProfileSchema } from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({ Error: ErrorSchema, Profile: ProfileSchema })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Profile', default: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'User Profile',
      description:
        'The User Profile endpoint returns information about the Uber user that has authorized with the application.',
      operationId: 'getMe',
    },
  })
