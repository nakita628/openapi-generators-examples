import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const uptodateRouter = t.router({
  getUptodate: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
