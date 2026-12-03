import { Elysia } from 'elysia'
import {
  ServiceErrorSchema,
  ThreeDS2ResultSchema,
  ThreeDS2ResultRequestSchema,
  ThreeDS2ResultResponseSchema,
} from '../../components/schemas'
import { Retrieve3ds2resultModel } from './model'

export const retrieve3ds2result = new Elysia()
  .model({
    ServiceError: ServiceErrorSchema,
    ThreeDS2Result: ThreeDS2ResultSchema,
    ThreeDS2ResultRequest: ThreeDS2ResultRequestSchema,
    ThreeDS2ResultResponse: ThreeDS2ResultResponseSchema,
  })
  .post('/retrieve3ds2Result', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ThreeDS2ResultRequest',
    response: {
      200: 'ThreeDS2ResultResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Payments'],
      summary: 'Get the 3DS2 authentication result',
      description: 'Retrieves the `threeDS2Result` after doing a 3D Secure 2 authentication only.',
      operationId: 'post-retrieve3ds2Result',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
