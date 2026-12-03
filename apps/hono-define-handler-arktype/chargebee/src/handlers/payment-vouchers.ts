import { Hono } from 'hono'
import { getPaymentVouchersPaymentVoucherIdHandler, postPaymentVouchersHandler } from '../routes'

export const paymentVouchersHandler = new Hono()
  .get(
    '/payment_vouchers/:payment-voucher-id',
    getPaymentVouchersPaymentVoucherIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_vouchers',
    postPaymentVouchersHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
