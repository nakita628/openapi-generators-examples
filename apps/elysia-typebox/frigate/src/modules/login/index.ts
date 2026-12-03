import { Elysia } from 'elysia'
import {
  AppPostLoginBodySchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { LoginModel } from './model'

export const login = new Elysia()
  .model({
    AppPostLoginBody: AppPostLoginBodySchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppPostLoginBody',
    response: { 200: LoginModel.login_login_postResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Auth'],
      summary: 'Login with credentials',
      description:
        '**Access:** Public — no authentication required.\n\nAuthenticates a user with username and password. Returns a JWT token as a secure HTTP-only cookie that can be used for subsequent API requests. The JWT token can also be retrieved from the response and used as a Bearer token in the Authorization header.\n\nExample using Bearer token:\n```\ncurl -H "Authorization: Bearer <token_value>" https://frigate_ip:8971/api/profile\n```',
      operationId: 'login_login_post',
    },
  })
