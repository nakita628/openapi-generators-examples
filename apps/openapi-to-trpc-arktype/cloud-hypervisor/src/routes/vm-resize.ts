import { initTRPC, TRPCError } from '@trpc/server'
import { VmResizeSchema } from '../components'

const t = initTRPC.create()

export const vmResizeRouter = t.router({
  putVmResize: t.procedure.input(VmResizeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
