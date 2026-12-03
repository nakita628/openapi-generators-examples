import { Elysia } from 'elysia'
import {
  AddressSchema,
  GetStoresUnderAccountRequestSchema,
  GetStoresUnderAccountResponseSchema,
  ServiceErrorSchema,
  StoreSchema,
} from '../../components/schemas'
import { GetstoresunderaccountModel } from './model'

export const getstoresunderaccount = new Elysia()
  .model({
    Address: AddressSchema,
    GetStoresUnderAccountRequest: GetStoresUnderAccountRequestSchema,
    GetStoresUnderAccountResponse: GetStoresUnderAccountResponseSchema,
    ServiceError: ServiceErrorSchema,
    Store: StoreSchema,
  })
  .post('/getStoresUnderAccount', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetStoresUnderAccountRequest',
    response: {
      200: 'GetStoresUnderAccountResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Get the stores of an account',
      description:
        'Returns a list of stores associated with a company account or a merchant account, including the status of each store.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
      operationId: 'post-getStoresUnderAccount',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
