import { Elysia } from 'elysia'
import {
  AdjustAuthorisationRequestSchema,
  AmountSchema,
  ModificationResultSchema,
  PlatformChargebackLogicSchema,
  ServiceErrorSchema,
  SplitSchema,
  SplitAmountSchema,
  ThreeDSecureDataSchema,
} from '../../components/schemas'
import { AdjustauthorisationModel } from './model'

export const adjustauthorisation = new Elysia()
  .model({
    AdjustAuthorisationRequest: AdjustAuthorisationRequestSchema,
    Amount: AmountSchema,
    ModificationResult: ModificationResultSchema,
    PlatformChargebackLogic: PlatformChargebackLogicSchema,
    ServiceError: ServiceErrorSchema,
    Split: SplitSchema,
    SplitAmount: SplitAmountSchema,
    ThreeDSecureData: ThreeDSecureDataSchema,
  })
  .post('/adjustAuthorisation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdjustAuthorisationRequest',
    response: {
      200: 'ModificationResult',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Modifications'],
      summary: 'Change the authorised amount',
      description:
        'Allows you to increase or decrease the authorised amount after the initial authorisation has taken place. This functionality enables for example tipping, improving the chances your authorisation will be valid, or charging the shopper when they have already left the merchant premises.\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/{paymentPspReference}/amountUpdates`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/(paymentPspReference)/amountUpdates) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n>The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
      operationId: 'post-adjustAuthorisation',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
