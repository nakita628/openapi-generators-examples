import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AnalyzeLocationResponseSchema, LocationInputSchema } from '../components'

const t = initTRPC.create()

export const analyzeLocationRouter = t.router({
  postAnalyzeLocation: t.procedure
    .input(type({ 'catalogFileName?': 'string', location: LocationInputSchema }))
    .output(AnalyzeLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
