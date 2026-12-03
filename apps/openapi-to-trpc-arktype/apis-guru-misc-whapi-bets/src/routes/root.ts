import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CashInResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  putBetIdCashin: t.procedure
    .input(type({ betId: 'string', cashInValue: 'number', cashinBetDelayId: 'string' }))
    .output(CashInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
