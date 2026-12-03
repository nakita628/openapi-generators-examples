import { initTRPC, TRPCError } from '@trpc/server'
import { PutResourceConfigRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServicePutResourceConfig: t.procedure
    .input(PutResourceConfigRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
