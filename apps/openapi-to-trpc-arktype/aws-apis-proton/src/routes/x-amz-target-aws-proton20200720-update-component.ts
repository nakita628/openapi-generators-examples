import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateComponentInputSchema, UpdateComponentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateComponentRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateComponent: t.procedure
    .input(UpdateComponentInputSchema)
    .output(UpdateComponentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
