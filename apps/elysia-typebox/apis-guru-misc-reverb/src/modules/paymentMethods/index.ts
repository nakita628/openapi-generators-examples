import { Elysia, t } from 'elysia'
import { PaymentMethodsModel } from './model'

export const paymentMethods = new Elysia().get('/payment_methods', () => { throw new Error('Not implemented') }, {
  response: { default: t.Void() },
  detail: {
    tags: ['payment_methods'],
    summary: 'Get list of payment methods',
    description: 'Get list of payment methods',
    operationId: 'getPayment_methods',
  },
})
