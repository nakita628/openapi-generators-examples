import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsEventSocket: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
