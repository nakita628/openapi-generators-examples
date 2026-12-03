import { Elysia } from 'elysia'
import {
  DisableRequestSchema,
  DisableResultSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DisableModel } from './model'

export const disable = new Elysia()
  .model({
    DisableRequest: DisableRequestSchema,
    DisableResult: DisableResultSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/disable', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DisableRequest',
    response: {
      200: 'DisableResult',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Disable stored payment details',
      description:
        'Disables stored payment details to stop charging a shopper with this particular recurring detail ID.\n\nFor more information, refer to [Disable stored details](https://docs.adyen.com/online-payments/classic-integrations/classic-api-integration/tokenization/disable-stored-details).',
      operationId: 'post-disable',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
