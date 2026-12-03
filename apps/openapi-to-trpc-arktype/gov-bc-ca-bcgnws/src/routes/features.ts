import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const featuresRouter = t.router({
  getFeaturesFeatureId: t.procedure.input(type({ featureId: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
