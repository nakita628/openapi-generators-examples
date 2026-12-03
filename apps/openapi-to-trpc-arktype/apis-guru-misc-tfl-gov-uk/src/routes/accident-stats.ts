import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema } from '../components'

const t = initTRPC.create()

export const AccidentStatsRouter = t.router({
  getAccidentStatsYear: t.procedure
    .input(type({ year: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
