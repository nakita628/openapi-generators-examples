import { initTRPC, TRPCError } from '@trpc/server'
import { VmResizeDiskSchema } from '../components'

const t = initTRPC.create()

export const vmResizeDiskRouter = t.router({
  putVmResizeDisk: t.procedure.input(VmResizeDiskSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
