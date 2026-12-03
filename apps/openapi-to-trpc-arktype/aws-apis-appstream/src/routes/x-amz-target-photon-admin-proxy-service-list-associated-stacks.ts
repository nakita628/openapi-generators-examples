import { initTRPC, TRPCError } from '@trpc/server'
import { ListAssociatedStacksRequestSchema, ListAssociatedStacksResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceListAssociatedStacksRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceListAssociatedStacks: t.procedure
    .input(ListAssociatedStacksRequestSchema)
    .output(ListAssociatedStacksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
