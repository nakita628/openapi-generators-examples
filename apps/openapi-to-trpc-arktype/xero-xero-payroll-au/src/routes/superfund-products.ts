import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SuperFundProductsSchema } from '../components'

const t = initTRPC.create()

export const SuperfundProductsRouter = t.router({
  getSuperfundProducts: t.procedure
    .input(type({ 'ABN?': 'string', 'USI?': 'string' }))
    .output(SuperFundProductsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
