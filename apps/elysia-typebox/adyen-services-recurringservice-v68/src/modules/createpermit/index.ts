import { Elysia } from 'elysia'
import {
  AmountSchema,
  CreatePermitRequestSchema,
  CreatePermitResultSchema,
  PermitSchema,
  PermitRestrictionSchema,
  PermitResultSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { CreatepermitModel } from './model'

export const createpermit = new Elysia()
  .model({
    Amount: AmountSchema,
    CreatePermitRequest: CreatePermitRequestSchema,
    CreatePermitResult: CreatePermitResultSchema,
    Permit: PermitSchema,
    PermitRestriction: PermitRestrictionSchema,
    PermitResult: PermitResultSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/createPermit', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePermitRequest',
    response: {
      200: 'CreatePermitResult',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Create new permits linked to a recurring contract.',
      description:
        'Create permits for a recurring contract, including support for defining restrictions.',
      operationId: 'post-createPermit',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
