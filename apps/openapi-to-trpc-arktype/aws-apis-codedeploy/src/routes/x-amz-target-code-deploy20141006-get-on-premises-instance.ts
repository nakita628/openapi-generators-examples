import { initTRPC, TRPCError } from '@trpc/server'
import { GetOnPremisesInstanceInputSchema, GetOnPremisesInstanceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006GetOnPremisesInstanceRouter = t.router({
  postXAmzTargetCodeDeploy20141006GetOnPremisesInstance: t.procedure
    .input(GetOnPremisesInstanceInputSchema)
    .output(GetOnPremisesInstanceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
