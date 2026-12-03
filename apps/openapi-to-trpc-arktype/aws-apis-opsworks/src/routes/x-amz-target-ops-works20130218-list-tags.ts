import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsRequestSchema, ListTagsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218ListTagsRouter = t.router({
  postXAmzTargetOpsWorks20130218ListTags: t.procedure
    .input(ListTagsRequestSchema)
    .output(ListTagsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
