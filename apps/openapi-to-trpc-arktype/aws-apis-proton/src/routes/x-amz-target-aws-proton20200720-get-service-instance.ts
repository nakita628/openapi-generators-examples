import { initTRPC, TRPCError } from '@trpc/server'
import { GetServiceInstanceInputSchema, GetServiceInstanceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720GetServiceInstanceRouter = t.router({
  postXAmzTargetAwsProton20200720GetServiceInstance: t.procedure
    .input(GetServiceInstanceInputSchema)
    .output(GetServiceInstanceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
