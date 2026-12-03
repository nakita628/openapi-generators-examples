import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const SettingsRouter = t.router({
  getSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
