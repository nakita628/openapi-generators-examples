import { Elysia } from 'elysia'
import {
  AddressSchema,
  AmountSchema,
  BankAccountSchema,
  CardSchema,
  NameSchema,
  RecurringSchema,
  ServiceErrorSchema,
  StoreDetailAndSubmitRequestSchema,
  StoreDetailAndSubmitResponseSchema,
} from '../../components/schemas'
import { StoredetailandsubmitthirdpartyModel } from './model'

export const storedetailandsubmitthirdparty = new Elysia()
  .model({
    Address: AddressSchema,
    Amount: AmountSchema,
    BankAccount: BankAccountSchema,
    Card: CardSchema,
    Name: NameSchema,
    Recurring: RecurringSchema,
    ServiceError: ServiceErrorSchema,
    StoreDetailAndSubmitRequest: StoreDetailAndSubmitRequestSchema,
    StoreDetailAndSubmitResponse: StoreDetailAndSubmitResponseSchema,
  })
  .post('/storeDetailAndSubmitThirdParty', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StoreDetailAndSubmitRequest',
    response: {
      200: 'StoreDetailAndSubmitResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Initialization'],
      summary: 'Store details and submit a payout',
      description:
        '> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the POST [/transfers](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers) endpoint instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nSubmits a payout and stores its details for subsequent payouts.\n\nThe submitted payout must be confirmed or declined either by a reviewer or via `/confirmThirdParty` or `/declineThirdParty` calls.',
      operationId: 'post-storeDetailAndSubmitThirdParty',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
