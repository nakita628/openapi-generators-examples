import { Elysia } from 'elysia'
import {
  AmountSchema,
  ModificationResultSchema,
  PlatformChargebackLogicSchema,
  ServiceErrorSchema,
  SplitSchema,
  SplitAmountSchema,
  TechnicalCancelRequestSchema,
  ThreeDSecureDataSchema,
} from '../../components/schemas'
import { TechnicalcancelModel } from './model'

export const technicalcancel = new Elysia()
  .model({
    Amount: AmountSchema,
    ModificationResult: ModificationResultSchema,
    PlatformChargebackLogic: PlatformChargebackLogicSchema,
    ServiceError: ServiceErrorSchema,
    Split: SplitSchema,
    SplitAmount: SplitAmountSchema,
    TechnicalCancelRequest: TechnicalCancelRequestSchema,
    ThreeDSecureData: ThreeDSecureDataSchema,
  })
  .post('/technicalCancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TechnicalCancelRequest',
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
      summary: 'Cancel an authorisation using your reference',
      description:
        'This endpoint allows you to cancel a payment if you do not have the PSP reference of the original payment request available.\n\nIn your call, refer to the original payment by using the `reference` that you specified in your payment request.\n\nFor more information, see [Technical cancel](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/cancel#technical-cancel). \n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/cancels`](https://docs.adyen.com/api-explorer/Checkout/latest/post/cancels) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
      operationId: 'post-technicalCancel',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
