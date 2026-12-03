import { initTRPC, TRPCError } from '@trpc/server'
import { VmRemoveDeviceSchema } from '../components'

const t = initTRPC.create()

export const vmRemoveDeviceRouter = t.router({
  putVmRemoveDevice: t.procedure.input(VmRemoveDeviceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
