import { Elysia } from 'elysia'
import {
  AccessTokenRequestSchema,
  AccessTokenResponseSchema,
  ExceptionSchema,
} from '../../components/schemas'
import { GeneratenewtokenModel } from './model'

export const generatenewtoken = new Elysia()
  .model({
    AccessTokenRequest: AccessTokenRequestSchema,
    AccessTokenResponse: AccessTokenResponseSchema,
    Exception: ExceptionSchema,
  })
  .post('/generateNewToken', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccessTokenRequest',
    response: { 200: 'AccessTokenResponse', 400: 'Exception', 403: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Authentication API'],
      summary: 'Generate new token to access API.',
      description:
        'This endpoint allows you to generate a new access token, which is a required field for all UniCourt API endpoints except for the Authentication API. To generate a new token, you must provide your Client ID and Client Secret ID which you can find by logging into your UniCourt account. At any time, you can have a maximum of 10 active access tokens. The tokens never expire and, if you make a request which would otherwise lead to you having more than 10 active tokens, you will receive an error message.',
      operationId: 'generateNewToken',
    },
  })
