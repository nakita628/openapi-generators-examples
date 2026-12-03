import { initTRPC, TRPCError } from '@trpc/server'
import { DisablePermitRequestSchema, DisablePermitResultSchema } from '../components'

const t = initTRPC.create()

export const disablePermitRouter = t.router({
  postDisablePermit: t.procedure
    .input(DisablePermitRequestSchema)
    .output(DisablePermitResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
