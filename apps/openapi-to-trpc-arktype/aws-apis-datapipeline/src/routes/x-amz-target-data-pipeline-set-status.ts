import { initTRPC, TRPCError } from '@trpc/server'
import { SetStatusInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineSetStatusRouter = t.router({
  postXAmzTargetDataPipelineSetStatus: t.procedure.input(SetStatusInputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
