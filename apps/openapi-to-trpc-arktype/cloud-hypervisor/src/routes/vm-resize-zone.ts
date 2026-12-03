import { initTRPC, TRPCError } from '@trpc/server'
import { VmResizeZoneSchema } from '../components'

const t = initTRPC.create()

export const vmResizeZoneRouter = t.router({
  putVmResizeZone: t.procedure.input(VmResizeZoneSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
