import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const comboRouter = t.router({
  putCombo: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
