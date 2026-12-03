import { initTRPC, TRPCError } from '@trpc/server'
import { IsVpcPeeredRequestSchema, IsVpcPeeredResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128IsVpcPeeredRouter = t.router({
  postXAmzTargetLightsail20161128IsVpcPeered: t.procedure
    .input(IsVpcPeeredRequestSchema)
    .output(IsVpcPeeredResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
