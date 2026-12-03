import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteKnownHostKeysRequestSchema, DeleteKnownHostKeysResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteKnownHostKeysRouter = t.router({
  postXAmzTargetLightsail20161128DeleteKnownHostKeys: t.procedure
    .input(DeleteKnownHostKeysRequestSchema)
    .output(DeleteKnownHostKeysResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
