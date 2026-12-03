import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  HrefSchema,
  PaymentMethodSchema,
  PaymentMethodBillingAddressSchema,
  PaymentMethodUpdateInputSchema,
} from '../../components/schemas'
import { PaymentMethodsModel } from './model'

export const paymentMethods = new Elysia()
  .model({
    Error: ErrorSchema,
    Href: HrefSchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentMethodBillingAddress: PaymentMethodBillingAddressSchema,
    PaymentMethodUpdateInput: PaymentMethodUpdateInputSchema,
  })
  .get('/payment-methods/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PaymentMethodsModel.findPaymentMethodByIdParams,
    query: PaymentMethodsModel.findPaymentMethodByIdQuery,
    response: { 200: 'PaymentMethod', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['PaymentMethods'],
      summary: 'Retrieve a payment method',
      description: 'Returns a payment method',
      operationId: 'findPaymentMethodById',
    },
  })
  .put('/payment-methods/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PaymentMethodsModel.updatePaymentMethodParams,
    query: PaymentMethodsModel.updatePaymentMethodQuery,
    body: 'PaymentMethodUpdateInput',
    response: { 200: 'PaymentMethod', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['PaymentMethods'],
      summary: 'Update the payment method',
      description: 'Updates the payment method.',
      operationId: 'updatePaymentMethod',
    },
  })
  .delete('/payment-methods/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentMethodsModel.deletePaymentMethodParams,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['PaymentMethods'],
      summary: 'Delete the payment method',
      description: 'Deletes the payment method.',
      operationId: 'deletePaymentMethod',
    },
  })
