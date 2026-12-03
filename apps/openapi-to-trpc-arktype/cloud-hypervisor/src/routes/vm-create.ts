import { initTRPC, TRPCError } from '@trpc/server'
import { VmConfigSchema } from '../components'

const t = initTRPC.create()

export const vmCreateRouter = t.router({
  putVmCreate: t.procedure.input(VmConfigSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
