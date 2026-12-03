import { Elysia } from 'elysia'
import { ManagerLoginRequestSchema, ManagerLoginResponseSchema } from '../../components/schemas'
import { ManagerModel } from './model'

export const manager = new Elysia()
  .model({
    ManagerLoginRequest: ManagerLoginRequestSchema,
    ManagerLoginResponse: ManagerLoginResponseSchema,
  })
  .post('/manager/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManagerLoginRequest',
    response: { 200: 'ManagerLoginResponse' },
    detail: {
      tags: ['Manager'],
      summary: 'Manager Login',
      description: 'Login for manager access',
      operationId: 'postManagerLogin',
    },
  })
