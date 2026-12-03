import { Elysia } from 'elysia'
import {
  AmountSchema,
  CancelOrderRequestSchema,
  CancelOrderResponseSchema,
  CreateOrderRequestSchema,
  CreateOrderResponseSchema,
  EncryptedOrderDataSchema,
  FraudCheckResultSchema,
  FraudResultSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { OrdersModel } from './model'

export const orders = new Elysia()
  .model({
    Amount: AmountSchema,
    CancelOrderRequest: CancelOrderRequestSchema,
    CancelOrderResponse: CancelOrderResponseSchema,
    CreateOrderRequest: CreateOrderRequestSchema,
    CreateOrderResponse: CreateOrderResponseSchema,
    EncryptedOrderData: EncryptedOrderDataSchema,
    FraudCheckResult: FraudCheckResultSchema,
    FraudResult: FraudResultSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/orders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrdersModel.postOrdersHeaders,
    body: 'CreateOrderRequest',
    response: {
      200: 'CreateOrderResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Create an order',
      description:
        'Creates an order to be used for partial payments. Make a POST `/orders` call before making a `/payments` call when processing payments with different payment methods.',
      operationId: 'post-orders',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/orders/cancel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrdersModel.postOrdersCancelHeaders,
    body: 'CancelOrderRequest',
    response: {
      200: 'CancelOrderResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Orders'],
      summary: 'Cancel an order',
      description:
        'Cancels an order. Cancellation of an order results in an automatic rollback of all payments made in the order, either by canceling or refunding the payment, depending on the type of payment method.',
      operationId: 'post-orders-cancel',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
