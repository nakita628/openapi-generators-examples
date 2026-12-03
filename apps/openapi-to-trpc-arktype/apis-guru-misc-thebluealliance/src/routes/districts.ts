import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DistrictListSchema } from '../components'

const t = initTRPC.create()

export const districtsRouter = t.router({
  getDistrictsYear: t.procedure
    .input(type({ year: 'number.integer' }))
    .output(type(DistrictListSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
