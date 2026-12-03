import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VaultedPaymentMethodSchema } from '../components'

const t = initTRPC.create()

export const vaultedPaymentMethodsRouter = t.router({
  getVaultedPaymentMethodsVaultedPaymentMethodId: t.procedure
    .input(type({ 'vaulted-payment-method-id': 'string' }))
    .output(
      type({
        vaulted_payment_method: VaultedPaymentMethodSchema.describe(
          'Resource object representing vaulted_payment_method',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
