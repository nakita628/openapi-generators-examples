import { initTRPC, TRPCError } from '@trpc/server'
import { CreateServiceInputSchema, CreateServiceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720CreateServiceRouter = t.router({
  postXAmzTargetAwsProton20200720CreateService: t.procedure
    .input(CreateServiceInputSchema)
    .output(CreateServiceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
