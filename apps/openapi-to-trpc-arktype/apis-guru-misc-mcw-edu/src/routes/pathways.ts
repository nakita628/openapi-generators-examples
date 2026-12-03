import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const pathwaysRouter = t.router({
  getPathwaysDiagramsSearchSearchString: t.procedure
    .input(type({ searchString: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPathwaysDiagramsForCategoryCategory: t.procedure
    .input(type({ category: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
