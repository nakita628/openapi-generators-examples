import { Elysia } from 'elysia'
import {
  ApplicationInfoSchema,
  CommonFieldSchema,
  ExternalPlatformSchema,
  MerchantDeviceSchema,
  ServiceErrorSchema,
  ShopperInteractionDeviceSchema,
  StandalonePaymentCancelRequestSchema,
  StandalonePaymentCancelResponseSchema,
} from '../../components/schemas'
import { CancelsModel } from './model'

export const cancels = new Elysia()
  .model({
    ApplicationInfo: ApplicationInfoSchema,
    CommonField: CommonFieldSchema,
    ExternalPlatform: ExternalPlatformSchema,
    MerchantDevice: MerchantDeviceSchema,
    ServiceError: ServiceErrorSchema,
    ShopperInteractionDevice: ShopperInteractionDeviceSchema,
    StandalonePaymentCancelRequest: StandalonePaymentCancelRequestSchema,
    StandalonePaymentCancelResponse: StandalonePaymentCancelResponseSchema,
  })
  .post('/cancels', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CancelsModel.postCancelsHeaders,
    body: 'StandalonePaymentCancelRequest',
    response: {
      201: 'StandalonePaymentCancelResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Modifications'],
      summary: 'Cancel an authorised payment',
      description:
        'Cancels the authorisation on a payment that has not yet been [captured](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/captures), and returns a unique reference for this request. You get the outcome of the request asynchronously, in a [**TECHNICAL_CANCEL** webhook](https://docs.adyen.com/online-payments/cancel#cancellation-webhook).\n\nIf you want to cancel a payment using the [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference), use the [`/payments/{paymentPspReference}/cancels`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/cancels) endpoint instead.\n\nIf you want to cancel a payment but are not sure whether it has been captured, use the [`/payments/{paymentPspReference}/reversals`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/reversals) endpoint instead.\n\nFor more information, refer to [Cancel](https://docs.adyen.com/online-payments/cancel).',
      operationId: 'post-cancels',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
