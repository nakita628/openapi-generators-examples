import { Elysia } from 'elysia'
import {
  AmountSchema,
  DeliveryAddressSchema,
  DeliveryMethodSchema,
  PaypalUpdateOrderRequestSchema,
  PaypalUpdateOrderResponseSchema,
  ServiceErrorSchema,
  TaxTotalSchema,
} from '../../components/schemas'
import { PaypalModel } from './model'

export const paypal = new Elysia()
  .model({
    Amount: AmountSchema,
    DeliveryAddress: DeliveryAddressSchema,
    DeliveryMethod: DeliveryMethodSchema,
    PaypalUpdateOrderRequest: PaypalUpdateOrderRequestSchema,
    PaypalUpdateOrderResponse: PaypalUpdateOrderResponseSchema,
    ServiceError: ServiceErrorSchema,
    TaxTotal: TaxTotalSchema,
  })
  .post('/paypal/updateOrder', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PaypalModel.postPaypalUpdateOrderHeaders,
    body: 'PaypalUpdateOrderRequest',
    response: {
      200: 'PaypalUpdateOrderResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Utility'],
      summary: 'Updates the order for PayPal Express Checkout',
      description:
        'Updates the order for PayPal Express Checkout. This can be used to update the PayPal lightbox with an updated amount and delivery methods based on the delivery address.',
      operationId: 'post-paypal-updateOrder',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
