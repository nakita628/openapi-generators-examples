import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteComponentInputSchema, DeleteComponentOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720DeleteComponentRouter = t.router({
  postXAmzTargetAwsProton20200720DeleteComponent: t.procedure
    .input(DeleteComponentInputSchema)
    .output(DeleteComponentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
