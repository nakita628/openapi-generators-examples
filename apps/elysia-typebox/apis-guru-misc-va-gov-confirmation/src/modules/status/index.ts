import { Elysia, t } from 'elysia'
import {
  APIErrorSchema,
  AuthorizationErrorSchema,
  VeteranStatusConfirmationSchema,
  VeteranStatusRequestSchema,
} from '../../components/schemas'
import { StatusModel } from './model'

export const status = new Elysia()
  .model({
    APIError: APIErrorSchema,
    AuthorizationError: AuthorizationErrorSchema,
    VeteranStatusConfirmation: VeteranStatusConfirmationSchema,
    VeteranStatusRequest: VeteranStatusRequestSchema,
  })
  .post('/status', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VeteranStatusRequest',
    response: {
      200: 'VeteranStatusConfirmation',
      400: 'APIError',
      401: 'AuthorizationError',
      403: 'AuthorizationError',
      503: t.Void(),
    },
    detail: {
      tags: ['veteran_confirmation_status'],
      summary: "Get confirmation about an individual's Veteran status according to the VA",
      operationId: 'getVeteranStatus',
      security: [{ apikey: [] }],
    },
  })
