import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const frontendRouter = t.router({
  getFrontendSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
