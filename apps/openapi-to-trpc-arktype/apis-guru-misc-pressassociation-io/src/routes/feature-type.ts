import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const featureTypeRouter = t.router({
  getFeatureType: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
