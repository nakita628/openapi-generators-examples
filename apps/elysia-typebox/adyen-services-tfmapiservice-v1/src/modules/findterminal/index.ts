import { Elysia } from 'elysia'
import {
  FindTerminalRequestSchema,
  FindTerminalResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { FindterminalModel } from './model'

export const findterminal = new Elysia()
  .model({
    FindTerminalRequest: FindTerminalRequestSchema,
    FindTerminalResponse: FindTerminalResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/findTerminal', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FindTerminalRequest',
    response: {
      200: 'FindTerminalResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Get the account or store of a terminal',
      description:
        'Returns the company account, merchant account, or store that a payment terminal is assigned to.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
      operationId: 'post-findTerminal',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
