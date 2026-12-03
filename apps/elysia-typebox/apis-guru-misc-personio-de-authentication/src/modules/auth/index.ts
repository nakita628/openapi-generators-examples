import { Elysia } from 'elysia'
import { AuthenticationTokenResponseSchema, ResponseSchema } from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AuthenticationTokenResponse: AuthenticationTokenResponseSchema,
    Response: ResponseSchema,
  })
  .post('/auth', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthModel.postAuthQuery,
    response: { 200: 'AuthenticationTokenResponse' },
    detail: { tags: [], description: 'Request Authentication Token', operationId: 'postAuth' },
  })
