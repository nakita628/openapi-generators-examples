import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const getChannelsRouter = t.router({
  getGetChannels: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
