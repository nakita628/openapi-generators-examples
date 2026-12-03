import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const faxesRouter = t.router({
  getFaxes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
