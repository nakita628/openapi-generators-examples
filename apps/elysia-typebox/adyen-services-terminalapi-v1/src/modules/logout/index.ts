import { Elysia } from 'elysia'
import {
  ErrorConditionSchema,
  LogoutRequestSchema,
  LogoutResponseSchema,
  ResponseSchema,
  ResultSchema,
} from '../../components/schemas'
import { LogoutModel } from './model'

export const logout = new Elysia()
  .model({
    ErrorCondition: ErrorConditionSchema,
    LogoutRequest: LogoutRequestSchema,
    LogoutResponse: LogoutResponseSchema,
    Response: ResponseSchema,
    Result: ResultSchema,
  })
  .post('/logout', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LogoutRequest',
    response: { 200: 'LogoutResponse' },
    detail: {
      tags: [],
      summary: 'Logout Request',
      description: 'Empty.\nContent of the Logout Request message.',
      operationId: 'postLogout',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
