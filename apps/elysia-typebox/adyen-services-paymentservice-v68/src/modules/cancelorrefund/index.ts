import { Elysia } from 'elysia'
import {
  CancelOrRefundRequestSchema,
  ModificationResultSchema,
  PlatformChargebackLogicSchema,
  ServiceErrorSchema,
  ThreeDSecureDataSchema,
} from '../../components/schemas'
import { CancelorrefundModel } from './model'

export const cancelorrefund = new Elysia()
  .model({
    CancelOrRefundRequest: CancelOrRefundRequestSchema,
    ModificationResult: ModificationResultSchema,
    PlatformChargebackLogic: PlatformChargebackLogicSchema,
    ServiceError: ServiceErrorSchema,
    ThreeDSecureData: ThreeDSecureDataSchema,
  })
  .post('/cancelOrRefund', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CancelOrRefundRequest',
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
      summary: 'Cancel or refund a payment',
      description:
        'Cancels a payment if it has not been captured yet, or refunds it if it has already been captured. This is useful when it is not certain if the payment has been captured or not (for example, when using auto-capture).\n\nDo not use this endpoint for payments that involve:\n * [Multiple partial captures](https://docs.adyen.com/online-payments/capture).\n * [Split data](https://docs.adyen.com/classic-platforms/processing-payments#providing-split-information) either at time of payment or capture for Adyen for Platforms.\n\n Instead, check if the payment has been captured and make a corresponding [`/refund`](https://docs.adyen.com/api-explorer/#/Payment/refund) or [`/cancel`](https://docs.adyen.com/api-explorer/#/Payment/cancel) call.\n\nFor more information, refer to [Cancel or refund](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/cancel-or-refund).\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/{paymentPspReference}/reversals`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/(paymentPspReference)/reversals) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
      operationId: 'post-cancelOrRefund',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
