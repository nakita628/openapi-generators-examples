import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  PaymentVoucherSchema,
} from '../../components/schemas'
import { PaymentVouchersModel } from './model'

export const paymentVouchers = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    PaymentVoucher: PaymentVoucherSchema,
  })
  .get('/payment_vouchers/:payment-voucher-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PaymentVouchersModel.retrieve_voucher_dataParams,
    headers: PaymentVouchersModel.retrieve_voucher_dataHeaders,
    response: {
      200: PaymentVouchersModel.retrieve_voucher_dataResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['payment_vouchers'],
      summary: 'Retrieve voucher data',
      description: 'Retrieves a voucher using the unique `payment_voucher_id`\n.\n',
      operationId: 'retrieve_voucher_data',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/payment_vouchers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PaymentVouchersModel.create_a_voucher_for_the_customer_to_initiate_paymentHeaders,
    body: PaymentVouchersModel.create_a_voucher_for_the_customer_to_initiate_paymentBody,
    response: {
      200: PaymentVouchersModel.create_a_voucher_for_the_customer_to_initiate_paymentResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['payment_vouchers'],
      summary: 'Create a voucher for the customer to initiate payment',
      description:
        'Creates a voucher type payment source. If you create this voucher type payment source using customer details, like tax ID, you can then generate a voucher with that payment source.\n',
      operationId: 'create_a_voucher_for_the_customer_to_initiate_payment',
      security: [{ BasicAuth: [] }],
    },
  })
