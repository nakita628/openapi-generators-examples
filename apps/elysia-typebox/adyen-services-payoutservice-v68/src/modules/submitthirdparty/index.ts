import { Elysia } from 'elysia'
import {
  AmountSchema,
  NameSchema,
  RecurringSchema,
  ServiceErrorSchema,
  SubmitRequestSchema,
  SubmitResponseSchema,
} from '../../components/schemas'
import { SubmitthirdpartyModel } from './model'

export const submitthirdparty = new Elysia()
  .model({
    Amount: AmountSchema,
    Name: NameSchema,
    Recurring: RecurringSchema,
    ServiceError: ServiceErrorSchema,
    SubmitRequest: SubmitRequestSchema,
    SubmitResponse: SubmitResponseSchema,
  })
  .post('/submitThirdParty', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubmitRequest',
    response: {
      200: 'SubmitResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Initialization'],
      summary: 'Submit a payout',
      description:
        '> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the POST [/transfers](https://docs.adyen.com/api-explorer/transfers/latest/post/transfers) endpoint instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nSubmits a payout using the previously stored payment details. To store payment details, use the `/storeDetail` API call.\n\nThe submitted payout must be confirmed or declined either by a reviewer or via `/confirmThirdParty` or `/declineThirdParty` calls.',
      operationId: 'post-submitThirdParty',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
