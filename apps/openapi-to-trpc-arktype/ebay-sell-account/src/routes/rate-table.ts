import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RateTableResponseSchema } from '../components'

const t = initTRPC.create()

export const rateTableRouter = t.router({
  getRateTable: t.procedure
    .input(type({ 'country_code?': 'string' }))
    .output(RateTableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
