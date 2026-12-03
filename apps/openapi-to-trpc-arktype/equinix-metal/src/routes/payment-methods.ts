import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaymentMethodSchema } from '../components'

const t = initTRPC.create()

export const paymentMethodsRouter = t.router({
  getPaymentMethodsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaymentMethodsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'billing_address?': type({}),
        'cardholder_name?': 'string',
        'default?': 'boolean',
        'expiration_month?': 'string',
        'expiration_year?': 'number.integer',
        'name?': 'string',
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentMethodsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
