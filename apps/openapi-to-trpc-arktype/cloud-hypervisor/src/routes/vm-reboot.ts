import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const vmRebootRouter = t.router({
  putVmReboot: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
