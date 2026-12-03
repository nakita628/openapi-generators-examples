import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserPaymentServiceProviderReadSchema } from '../components'

const t = initTRPC.create()

export const userPaymentServiceProviderRouter = t.router({
  getUserPaymentServiceProviderItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(UserPaymentServiceProviderReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
