import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const timezonesRouter = t.router({
  getTimezones: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
