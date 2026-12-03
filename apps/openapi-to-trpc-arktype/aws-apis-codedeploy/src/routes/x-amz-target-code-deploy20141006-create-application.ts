import { initTRPC, TRPCError } from '@trpc/server'
import { CreateApplicationInputSchema, CreateApplicationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006CreateApplicationRouter = t.router({
  postXAmzTargetCodeDeploy20141006CreateApplication: t.procedure
    .input(CreateApplicationInputSchema)
    .output(CreateApplicationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
