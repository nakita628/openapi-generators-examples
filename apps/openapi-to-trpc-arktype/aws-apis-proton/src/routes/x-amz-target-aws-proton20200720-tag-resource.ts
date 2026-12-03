import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720TagResourceRouter = t.router({
  postXAmzTargetAwsProton20200720TagResource: t.procedure
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
