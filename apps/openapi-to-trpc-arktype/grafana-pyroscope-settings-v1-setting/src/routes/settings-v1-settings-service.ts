import { initTRPC, TRPCError } from '@trpc/server'
import {
  SettingsV1DeleteSettingsRequestSchema,
  SettingsV1DeleteSettingsResponseSchema,
  SettingsV1GetSettingsRequestSchema,
  SettingsV1GetSettingsResponseSchema,
  SettingsV1SetSettingsRequestSchema,
  SettingsV1SetSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const settingsV1SettingsServiceRouter = t.router({
  postSettingsV1SettingsServiceDelete: t.procedure
    .input(SettingsV1DeleteSettingsRequestSchema)
    .output(SettingsV1DeleteSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsV1SettingsServiceGet: t.procedure
    .input(SettingsV1GetSettingsRequestSchema)
    .output(SettingsV1GetSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsV1SettingsServiceSet: t.procedure
    .input(SettingsV1SetSettingsRequestSchema)
    .output(SettingsV1SetSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
