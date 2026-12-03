import { Elysia, t } from 'elysia'
import { CreatePaymentRequestSchema } from '../../components/schemas'
import { PaymentModel } from './model'

export const payment = new Elysia()
  .model({ CreatePaymentRequest: CreatePaymentRequestSchema })
  .post('/payment/addrequest', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePaymentRequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['paymentPortal'],
      summary:
        'Creates a new payment request. Will return request id to check for transaction state and ergopay url to show the user as QR code',
      operationId: 'addPaymentRequest',
    },
  })
  .get('/payment/state/:requestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentModel.getPaymentStateParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['paymentPortal'],
      summary:
        'Returns the state of a payment request. Please note that payment requests are purged after some time, so persist the state at your side when needed',
      operationId: 'getPaymentState',
    },
  })
