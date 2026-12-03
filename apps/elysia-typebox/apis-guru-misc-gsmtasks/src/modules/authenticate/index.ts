import { Elysia } from 'elysia'
import { AuthTokenSchema } from '../../components/schemas'
import { AuthenticateModel } from './model'

export const authenticate = new Elysia()
  .model({ AuthToken: AuthTokenSchema })
  .post('/authenticate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthToken',
    response: { 200: 'AuthToken' },
    detail: { tags: ['authenticate'], operationId: 'authenticate_create' },
  })
