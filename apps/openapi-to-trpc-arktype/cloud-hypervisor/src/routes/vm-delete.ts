import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const vmDeleteRouter = t.router({
  putVmDelete: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
