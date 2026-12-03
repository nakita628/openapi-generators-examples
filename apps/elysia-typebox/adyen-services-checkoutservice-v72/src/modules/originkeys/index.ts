import { Elysia } from 'elysia'
import {
  ServiceErrorSchema,
  UtilityRequestSchema,
  UtilityResponseSchema,
} from '../../components/schemas'
import { OriginkeysModel } from './model'

export const originkeys = new Elysia()
  .model({
    ServiceError: ServiceErrorSchema,
    UtilityRequest: UtilityRequestSchema,
    UtilityResponse: UtilityResponseSchema,
  })
  .post('/originKeys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OriginkeysModel.postOriginKeysHeaders,
    body: 'UtilityRequest',
    response: {
      200: 'UtilityResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Utility'],
      summary: 'Create originKey values for domains',
      description:
        "This operation takes the origin domains and returns a JSON object containing the corresponding origin keys for the domains. \n> If you're still using origin key for your Web Drop-in or Components integration, we recommend [switching to client key](https://docs.adyen.com/development-resources/client-side-authentication/migrate-from-origin-key-to-client-key). This allows you to use a single key for all origins, add or remove origins without generating a new key, and detect the card type from the number entered in your payment form. ",
      operationId: 'post-originKeys',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
