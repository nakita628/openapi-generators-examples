import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const cookiesFormNonExplodedRouter = t.router({
  getCookiesFormNonExploded: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
