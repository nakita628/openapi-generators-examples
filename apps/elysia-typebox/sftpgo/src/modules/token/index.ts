import { Elysia } from 'elysia'
import { ApiResponseSchema, TokenSchema } from '../../components/schemas'
import { TokenModel } from './model'

export const token = new Elysia()
  .model({ ApiResponse: ApiResponseSchema, Token: TokenSchema })
  .get('/token', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TokenModel.get_tokenHeaders,
    response: {
      200: 'Token',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['token'],
      summary: 'Get a new admin access token',
      description: 'Returns an access token and its expiration',
      operationId: 'get_token',
      security: [{ BasicAuth: [] }],
    },
  })
