import { Elysia } from 'elysia'
import {
  AddressSchema,
  GetTerminalsUnderAccountRequestSchema,
  GetTerminalsUnderAccountResponseSchema,
  MerchantAccountSchema,
  ServiceErrorSchema,
  StoreSchema,
} from '../../components/schemas'
import { GetterminalsunderaccountModel } from './model'

export const getterminalsunderaccount = new Elysia()
  .model({
    Address: AddressSchema,
    GetTerminalsUnderAccountRequest: GetTerminalsUnderAccountRequestSchema,
    GetTerminalsUnderAccountResponse: GetTerminalsUnderAccountResponseSchema,
    MerchantAccount: MerchantAccountSchema,
    ServiceError: ServiceErrorSchema,
    Store: StoreSchema,
  })
  .post('/getTerminalsUnderAccount', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetTerminalsUnderAccountRequest',
    response: {
      200: 'GetTerminalsUnderAccountResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Get the list of terminals',
      description:
        'Returns a list of payment terminals associated with a company account, merchant account, or store. The response shows whether the terminals are in the inventory, or in-store (ready for boarding or already boarded).\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
      operationId: 'post-getTerminalsUnderAccount',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
