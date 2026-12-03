import { Elysia } from 'elysia'
import {
  CreateMobileAuthorizationCodeRequestSchema,
  CreateMobileAuthorizationCodeResponseSchema,
  ErrorSchema,
} from '../../components/schemas'
import { MobileModel } from './model'

export const mobile = new Elysia()
  .model({
    CreateMobileAuthorizationCodeRequest: CreateMobileAuthorizationCodeRequestSchema,
    CreateMobileAuthorizationCodeResponse: CreateMobileAuthorizationCodeResponseSchema,
    Error: ErrorSchema,
  })
  .post('/mobile/authorization-code', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateMobileAuthorizationCodeRequest',
    response: { 200: 'CreateMobileAuthorizationCodeResponse' },
    detail: {
      tags: ['MobileAuthorization'],
      summary: 'CreateMobileAuthorizationCode',
      description:
        'Generates code to authorize a mobile application to connect to a Square card reader\n\nAuthorization codes are one-time-use and expire __60 minutes__ after being issued.\n\n__Important:__ The `Authorization` header you provide to this endpoint must have the following format:\n\n```\nAuthorization: Bearer ACCESS_TOKEN\n```\n\nReplace `ACCESS_TOKEN` with a\n[valid production authorization credential](https://developer.squareup.com/docs/build-basics/access-tokens).',
      operationId: 'CreateMobileAuthorizationCode',
      security: [{ oauth2: ['PAYMENTS_WRITE_IN_PERSON'] }],
    },
  })
