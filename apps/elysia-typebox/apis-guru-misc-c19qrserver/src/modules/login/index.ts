import { Elysia } from 'elysia'
import { InvalidTokenSchema, LoginResponseSchema } from '../../components/schemas'
import { LoginModel } from './model'

export const login = new Elysia()
  .model({ InvalidToken: InvalidTokenSchema, LoginResponse: LoginResponseSchema })
  .post('/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: LoginModel.postLoginBody,
    response: { 200: 'LoginResponse', 401: 'InvalidToken' },
    detail: {
      tags: ['Authentication'],
      summary: 'Log in to get an API token',
      description: 'Submit your email and password to get an API token',
      operationId: 'postLogin',
    },
  })
