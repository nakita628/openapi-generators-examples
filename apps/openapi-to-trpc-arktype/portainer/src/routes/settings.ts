import { initTRPC, TRPCError } from '@trpc/server'
import {
  PortainerSettingsSchema,
  SettingsPublicSettingsResponseSchema,
  SettingsSettingsUpdatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettings: t.procedure.output(PortainerSettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSettings: t.procedure
    .input(SettingsSettingsUpdatePayloadSchema)
    .output(PortainerSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsPublic: t.procedure.output(SettingsPublicSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
