import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const featureCategoriesRouter = t.router({
  getFeatureCategories: t.procedure.input(type({ outputFormat: "'json' | 'xml'" })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
