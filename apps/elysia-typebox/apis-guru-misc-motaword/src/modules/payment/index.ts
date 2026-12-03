import { Elysia } from 'elysia'
import {
  AddressSchema,
  BillingAddressSchema,
  CreditCardSchema,
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
  PaymentInfoSchema,
  UpdatePaymentInfoSchema,
} from '../../components/schemas'
import { PaymentModel } from './model'

export const payment = new Elysia()
  .model({
    Address: AddressSchema,
    BillingAddress: BillingAddressSchema,
    CreditCard: CreditCardSchema,
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
    PaymentInfo: PaymentInfoSchema,
    UpdatePaymentInfo: UpdatePaymentInfoSchema,
  })
  .get('/payment', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PaymentInfo', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'View your payment and billing info',
      description:
        'Returns billing and saved credit card information for user, and their corporate account if present & allowed.',
      operationId: 'getPaymentInfo',
    },
  })
  .post('/payment', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdatePaymentInfo',
    response: { 200: 'PaymentInfo', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Update payment info',
      description: 'Update your billing and saved credit card information',
      operationId: 'updatePaymentInfo',
    },
  })
  .post('/payment/reset-corporate-payment-code', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CreditCard', 404: 'Error' },
    detail: {
      tags: ['Payment'],
      summary: 'Reset payment code',
      description:
        "Reset your corporate account's payment code to bypass credit card payment. This will invalidate your current payment code and your users should be aware of this change while ordering translations.",
      operationId: 'resetCorporatePaymentCode',
    },
  })
  .post('/payment/toggle-corporate-auto-charge', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['Payment'],
      summary: 'Manage automatic charges on your credit card',
      description: 'Toggle (enable/disable) automatic charges on the credit card on file.',
      operationId: 'toggleCorporateAutoCharge',
    },
  })
  .get('/payment/:cardId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentModel.getCreditCardParams,
    response: { 200: 'CreditCard', 404: 'Error' },
    detail: { tags: ['Payment'], summary: 'View saved credit card', operationId: 'getCreditCard' },
  })
  .delete('/payment/:cardId/delete', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentModel.deleteCreditCardParams,
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: { tags: ['Payment'], summary: 'Delete credit card', operationId: 'deleteCreditCard' },
  })
  .post('/payment/:cardId/reset-payment-code', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentModel.resetCardPaymentCodeParams,
    response: { 200: 'CreditCard', 404: 'Error' },
    detail: {
      tags: ['Payment'],
      summary: 'Reset credit card payment code',
      description:
        'Reset the payment code used to bypass credit card payment. This will invalidate your current payment code and your users should be aware of this change while ordering translations.',
      operationId: 'resetCardPaymentCode',
    },
  })
  .get('/:userId/payment', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentModel.getUserPaymentInfoParams,
    response: { 200: 'PaymentInfo', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: "View user's payment and billing info",
      description:
        'Returns billing and saved credit card information for user, and their corporate account if present & allowed.',
      operationId: 'getUserPaymentInfo',
    },
  })
  .post('/:userId/payment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PaymentModel.updateUserPaymentInfoParams,
    body: 'PaymentInfo',
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'Update user payment info',
      description: "Update user's billing and saved credit card information",
      operationId: 'updateUserPaymentInfo',
    },
  })
