import { Elysia } from 'elysia'
import {
  CancelRequestSchema,
  ModificationResultSchema,
  PlatformChargebackLogicSchema,
  ServiceErrorSchema,
  SplitSchema,
  SplitAmountSchema,
  ThreeDSecureDataSchema,
} from '../../components/schemas'
import { CancelModel } from './model'

export const cancel = new Elysia()
  .model({
    CancelRequest: CancelRequestSchema,
    ModificationResult: ModificationResultSchema,
    PlatformChargebackLogic: PlatformChargebackLogicSchema,
    ServiceError: ServiceErrorSchema,
    Split: SplitSchema,
    SplitAmount: SplitAmountSchema,
    ThreeDSecureData: ThreeDSecureDataSchema,
  })
  .post('/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CancelRequest',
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
      summary: 'Cancel an authorisation',
      description:
        'Cancels the authorisation hold on a payment, returning a unique reference for this request. You can cancel payments after authorisation only for payment methods that support distinct authorisations and captures.\n\nFor more information, refer to [Cancel](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/cancel).\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/{paymentPspReference}/cancels`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/(paymentPspReference)/cancels) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
      operationId: 'post-cancel',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
