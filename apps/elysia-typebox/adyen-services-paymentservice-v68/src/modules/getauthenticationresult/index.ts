import { Elysia } from 'elysia'
import {
  AuthenticationResultRequestSchema,
  AuthenticationResultResponseSchema,
  ServiceErrorSchema,
  ThreeDS1ResultSchema,
  ThreeDS2ResultSchema,
} from '../../components/schemas'
import { GetauthenticationresultModel } from './model'

export const getauthenticationresult = new Elysia()
  .model({
    AuthenticationResultRequest: AuthenticationResultRequestSchema,
    AuthenticationResultResponse: AuthenticationResultResponseSchema,
    ServiceError: ServiceErrorSchema,
    ThreeDS1Result: ThreeDS1ResultSchema,
    ThreeDS2Result: ThreeDS2ResultSchema,
  })
  .post('/getAuthenticationResult', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticationResultRequest',
    response: {
      200: 'AuthenticationResultResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Payments'],
      summary: 'Get the 3DS authentication result',
      description: 'Return the authentication result after doing a 3D Secure authentication only.',
      operationId: 'post-getAuthenticationResult',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
