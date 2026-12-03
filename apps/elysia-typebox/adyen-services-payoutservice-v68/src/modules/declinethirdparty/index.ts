import { Elysia } from 'elysia'
import {
  ModifyRequestSchema,
  ModifyResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DeclinethirdpartyModel } from './model'

export const declinethirdparty = new Elysia()
  .model({
    ModifyRequest: ModifyRequestSchema,
    ModifyResponse: ModifyResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/declineThirdParty', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ModifyRequest',
    response: {
      200: 'ModifyResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Reviewing'],
      summary: 'Cancel a payout',
      description:
        '> This endpoint is **deprecated** and no longer supports new integrations. Do one of the following:\n>- If you are building a new integration, use the [Transfers API](https://docs.adyen.com/api-explorer/transfers/latest/overview) instead.\n> - If you are already using the Payout API, reach out to your Adyen contact to learn how to migrate to the Transfers API.\n>\n> With the Transfers API, you can:\n> - Handle multiple payout use cases with a single API.\n> - Use new payout functionalities, such as instant payouts to bank accounts.\n> - Receive webhooks with more details and defined transfer states.\n>\n> For more information about the payout features of the Transfers API, see our [Payouts](https://docs.adyen.com/payouts/payout-service) documentation.\n\n\nCancels a previously submitted payout.\n\nTo confirm and send a payout, use the `/confirmThirdParty` endpoint.',
      operationId: 'post-declineThirdParty',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
