import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006TagResourceRouter = t.router({
  postXAmzTargetCodeDeploy20141006TagResource: t.procedure
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
