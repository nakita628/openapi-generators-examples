import { initTRPC, TRPCError } from '@trpc/server'
import { DeregisterInstanceRequestSchema, DeregisterInstanceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314DeregisterInstanceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314DeregisterInstance: t.procedure
    .input(DeregisterInstanceRequestSchema)
    .output(DeregisterInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
