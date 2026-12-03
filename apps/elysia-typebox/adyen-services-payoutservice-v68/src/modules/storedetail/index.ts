import { Elysia } from 'elysia'
import {
  AddressSchema,
  BankAccountSchema,
  CardSchema,
  NameSchema,
  RecurringSchema,
  ServiceErrorSchema,
  StoreDetailRequestSchema,
  StoreDetailResponseSchema,
} from '../../components/schemas'
import { StoredetailModel } from './model'

export const storedetail = new Elysia()
  .model({
    Address: AddressSchema,
    BankAccount: BankAccountSchema,
    Card: CardSchema,
    Name: NameSchema,
    Recurring: RecurringSchema,
    ServiceError: ServiceErrorSchema,
    StoreDetailRequest: StoreDetailRequestSchema,
    StoreDetailResponse: StoreDetailResponseSchema,
  })
  .post('/storeDetail', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StoreDetailRequest',
    response: {
      200: 'StoreDetailResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Initialization'],
      summary: 'Store payout details',
      description:
        '> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the [Transfers API](https://docs.adyen.com/api-explorer/transfers/latest/overview) instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nStores payment details under the `PAYOUT` recurring contract. These payment details can be used later to submit a payout via the `/submitThirdParty` call.',
      operationId: 'post-storeDetail',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
