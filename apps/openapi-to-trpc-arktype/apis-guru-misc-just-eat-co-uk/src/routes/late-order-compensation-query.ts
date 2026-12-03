import { initTRPC, TRPCError } from '@trpc/server'
import { LateOrderCompensationQuerySchema } from '../components'

const t = initTRPC.create()

export const lateOrderCompensationQueryRouter = t.router({
  postLateOrderCompensationQuery: t.procedure
    .input(LateOrderCompensationQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
