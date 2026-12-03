import { Elysia } from 'elysia'
import {
  AssignTerminalsRequestSchema,
  AssignTerminalsResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { AssignterminalsModel } from './model'

export const assignterminals = new Elysia()
  .model({
    AssignTerminalsRequest: AssignTerminalsRequestSchema,
    AssignTerminalsResponse: AssignTerminalsResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/assignTerminals', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssignTerminalsRequest',
    response: {
      200: 'AssignTerminalsResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Assign terminals',
      description:
        'Assigns one or more payment terminals to a merchant account or a store. You can also use this endpoint to reassign terminals between merchant accounts or stores, and to unassign a terminal and return it to company inventory.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
      operationId: 'post-assignTerminals',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
