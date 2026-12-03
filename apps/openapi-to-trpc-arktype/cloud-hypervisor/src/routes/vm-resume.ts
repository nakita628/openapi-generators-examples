import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const vmResumeRouter = t.router({
  putVmResume: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
