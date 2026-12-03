import { Elysia } from 'elysia'
import {
  DisablePermitRequestSchema,
  DisablePermitResultSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DisablepermitModel } from './model'

export const disablepermit = new Elysia()
  .model({
    DisablePermitRequest: DisablePermitRequestSchema,
    DisablePermitResult: DisablePermitResultSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/disablePermit', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DisablePermitRequest',
    response: {
      200: 'DisablePermitResult',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Disable an existing permit.',
      description: 'Disable a permit that was previously linked to a recurringDetailReference.',
      operationId: 'post-disablePermit',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
