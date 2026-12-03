import { Elysia } from 'elysia'
import { ErrorSchema, PaymentMethodSchema } from '../../components/schemas'
import { BillingModel } from './model'

export const billing = new Elysia()
  .model({ Error: ErrorSchema, PaymentMethod: PaymentMethodSchema })
  .get('/billing/payment_methods', () => { throw new Error('Not implemented') }, {
    response: { 200: BillingModel.listPaymentMethodsForUserResponse200, default: 'Error' },
    detail: {
      tags: ['paymentMethod'],
      summary: 'List payment methods',
      operationId: 'listPaymentMethodsForUser',
    },
  })
