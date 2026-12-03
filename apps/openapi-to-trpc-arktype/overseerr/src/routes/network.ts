import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductionCompanySchema } from '../components'

const t = initTRPC.create()

export const networkRouter = t.router({
  getNetworkNetworkId: t.procedure
    .input(type({ networkId: 'number' }))
    .output(ProductionCompanySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
