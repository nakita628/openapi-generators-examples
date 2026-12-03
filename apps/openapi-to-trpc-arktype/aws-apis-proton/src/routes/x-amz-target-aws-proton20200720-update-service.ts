import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateServiceInputSchema, UpdateServiceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServiceRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateService: t.procedure
    .input(UpdateServiceInputSchema)
    .output(UpdateServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
