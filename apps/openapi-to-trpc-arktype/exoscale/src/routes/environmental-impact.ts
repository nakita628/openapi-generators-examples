import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImpactBreakdownSchema, ImpactValueWithUnitSchema } from '../components'

const t = initTRPC.create()

export const environmentalImpactRouter = t.router({
  postEnvironmentalImpactEstimate: t.procedure
    .input(type({ sku: 'string', 'metadata?': type({}) }))
    .output(type({ impact: type({ '[string]': ImpactValueWithUnitSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnvironmentalImpactReport: t.procedure
    .input(type({ 'from?': 'string', 'to?': 'string' }))
    .output(ImpactBreakdownSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
