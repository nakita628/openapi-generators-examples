import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTagsRequestSchema, DeleteTagsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteTagsRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteTags: t.procedure
    .input(DeleteTagsRequestSchema)
    .output(DeleteTagsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
