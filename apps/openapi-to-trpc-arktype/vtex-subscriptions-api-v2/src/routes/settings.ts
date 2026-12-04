import { initTRPC, TRPCError } from '@trpc/server'
import { SettingsSchema } from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure.output(SettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSettings: t.procedure
    .input(SettingsSchema)
    .output(SettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
