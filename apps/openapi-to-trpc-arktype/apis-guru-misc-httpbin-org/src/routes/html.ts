import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const htmlRouter = t.router({
  getHtml: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
