import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const GetAvailableLocalesRouter = t.router({
  getGetAvailableLocales: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
