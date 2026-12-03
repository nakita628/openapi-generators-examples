import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const billingRouter = t.router({
  getBilling: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
