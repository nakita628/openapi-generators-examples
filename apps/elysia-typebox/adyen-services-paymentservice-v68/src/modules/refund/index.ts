import { Elysia } from 'elysia'
import {
  AmountSchema,
  ModificationResultSchema,
  PlatformChargebackLogicSchema,
  RefundRequestSchema,
  ServiceErrorSchema,
  SplitSchema,
  SplitAmountSchema,
  ThreeDSecureDataSchema,
} from '../../components/schemas'
import { RefundModel } from './model'

export const refund = new Elysia()
  .model({
    Amount: AmountSchema,
    ModificationResult: ModificationResultSchema,
    PlatformChargebackLogic: PlatformChargebackLogicSchema,
    RefundRequest: RefundRequestSchema,
    ServiceError: ServiceErrorSchema,
    Split: SplitSchema,
    SplitAmount: SplitAmountSchema,
    ThreeDSecureData: ThreeDSecureDataSchema,
  })
  .post('/refund', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefundRequest',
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
      summary: 'Refund a captured payment',
      description:
        "Refunds a payment that has previously been captured, returning a unique reference for this request. Refunding can be done on the full captured amount or a partial amount. Multiple (partial) refunds will be accepted as long as their sum doesn't exceed the captured amount. Payments which have been authorised, but not captured, cannot be refunded, use the /cancel method instead.\n\nSome payment methods/gateways do not support partial/multiple refunds.\nA margin above the captured limit can be configured to cover shipping/handling costs.\n\nFor more information, refer to [Refund](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/refund).\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/{paymentPspReference}/refunds`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/(paymentPspReference)/refunds) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.",
      operationId: 'post-refund',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
