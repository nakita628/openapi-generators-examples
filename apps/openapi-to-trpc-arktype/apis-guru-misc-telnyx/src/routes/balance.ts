import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserBalanceSchema } from '../components'

const t = initTRPC.create()

export const balanceRouter = t.router({
  getBalance: t.procedure.output(type({ 'data?': UserBalanceSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
