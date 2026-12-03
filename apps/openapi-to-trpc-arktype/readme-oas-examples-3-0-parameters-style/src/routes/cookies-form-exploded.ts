import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const cookiesFormExplodedRouter = t.router({
  getCookiesFormExploded: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
