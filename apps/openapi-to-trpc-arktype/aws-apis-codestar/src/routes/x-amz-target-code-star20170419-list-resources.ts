import { initTRPC, TRPCError } from '@trpc/server'
import { ListResourcesRequestSchema, ListResourcesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419ListResourcesRouter = t.router({
  postXAmzTargetCodeStar20170419ListResources: t.procedure
    .input(ListResourcesRequestSchema)
    .output(ListResourcesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
