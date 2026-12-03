import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const daysSupplyRouter = t.router({
  getDaysSupply: t.procedure
    .input(type({ jwt: 'string', brandName: 'string', 'regionName?': 'string' }))
    .output(GenericResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
