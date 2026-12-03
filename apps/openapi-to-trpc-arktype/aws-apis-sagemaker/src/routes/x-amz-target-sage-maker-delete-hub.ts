import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteHubRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteHubRouter = t.router({
  postXAmzTargetSageMakerDeleteHub: t.procedure.input(DeleteHubRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
