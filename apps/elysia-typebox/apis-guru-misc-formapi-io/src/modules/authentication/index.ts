import { Elysia } from 'elysia'
import { AuthenticationErrorSchema } from '../../components/schemas'
import { AuthenticationModel } from './model'

export const authentication = new Elysia()
  .model({ AuthenticationError: AuthenticationErrorSchema })
  .get('/authentication', () => { throw new Error('Not implemented') }, {
    response: {
      200: AuthenticationModel.testAuthenticationResponse200,
      401: 'AuthenticationError',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Test Authentication',
      operationId: 'testAuthentication',
      security: [{ api_token_basic: [] }],
    },
  })
