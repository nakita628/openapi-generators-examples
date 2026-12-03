import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaymentVoucherSchema } from '../components'

const t = initTRPC.create()

export const paymentVouchersRouter = t.router({
  getPaymentVouchersPaymentVoucherId: t.procedure
    .input(type({ 'payment-voucher-id': 'string' }))
    .output(
      type({
        payment_voucher: PaymentVoucherSchema.describe(
          'Resource object representing payment_voucher\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentVouchers: t.procedure
    .output(
      type({
        payment_voucher: PaymentVoucherSchema.describe(
          'Resource object representing payment_voucher\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
