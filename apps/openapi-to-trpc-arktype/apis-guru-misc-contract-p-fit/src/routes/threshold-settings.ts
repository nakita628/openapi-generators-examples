import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SettingThresholdModelGetSchema, ThresholdModelSchema } from '../components'

const t = initTRPC.create()

export const thresholdSettingsRouter = t.router({
  getThresholdSettings: t.procedure
    .output(type(SettingThresholdModelGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThresholdSettingsScope: t.procedure
    .input(type({ scope: 'string', 'default?': 'boolean' }))
    .output(SettingThresholdModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThresholdSettingsScope: t.procedure.input(type({ scope: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchThresholdSettingsScope: t.procedure
    .input(type({ scope: 'string', 'thresholds?': ThresholdModelSchema }))
    .output(SettingThresholdModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
