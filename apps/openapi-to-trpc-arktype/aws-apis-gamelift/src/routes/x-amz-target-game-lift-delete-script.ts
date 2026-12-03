import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteScriptInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteScriptRouter = t.router({
  postXAmzTargetGameLiftDeleteScript: t.procedure.input(DeleteScriptInputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
