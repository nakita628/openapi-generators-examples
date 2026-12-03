import { Elysia } from 'elysia'
import {
  EstablishmentIdentitySchema,
  PersonIdentitySchema,
  UserSchema,
} from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({
    EstablishmentIdentity: EstablishmentIdentitySchema,
    PersonIdentity: PersonIdentitySchema,
    User: UserSchema,
  })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User' },
    detail: {
      tags: ['Account'],
      summary: 'Get current user',
      description: 'Get current logged user, as `User` object',
      operationId: 'account.get',
      security: [{}],
    },
  })
  .post('/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.accountUpdateQuery,
    response: { 200: 'User' },
    detail: {
      tags: ['Account'],
      summary: 'Update current user',
      description: 'Update current user informations',
      operationId: 'account.update',
      security: [{}, {}],
    },
  })
