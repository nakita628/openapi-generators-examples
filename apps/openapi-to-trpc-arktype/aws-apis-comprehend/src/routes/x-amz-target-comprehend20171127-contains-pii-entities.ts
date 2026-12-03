import { initTRPC, TRPCError } from '@trpc/server'
import { ContainsPiiEntitiesRequestSchema, ContainsPiiEntitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ContainsPiiEntitiesRouter = t.router({
  postXAmzTargetComprehend20171127ContainsPiiEntities: t.procedure
    .input(ContainsPiiEntitiesRequestSchema)
    .output(ContainsPiiEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
