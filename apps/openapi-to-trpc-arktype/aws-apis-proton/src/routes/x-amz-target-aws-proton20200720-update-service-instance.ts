import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateServiceInstanceInputSchema, UpdateServiceInstanceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServiceInstanceRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateServiceInstance: t.procedure
    .input(UpdateServiceInstanceInputSchema)
    .output(UpdateServiceInstanceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
