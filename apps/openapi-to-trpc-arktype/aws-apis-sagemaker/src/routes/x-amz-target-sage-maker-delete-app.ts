import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAppRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteAppRouter = t.router({
  postXAmzTargetSageMakerDeleteApp: t.procedure.input(DeleteAppRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
