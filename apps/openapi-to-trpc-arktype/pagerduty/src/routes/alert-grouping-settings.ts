import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AlertGroupingSettingSchema } from '../components'

const t = initTRPC.create()

export const alertGroupingSettingsRouter = t.router({
  getAlertGroupingSettings: t.procedure
    .input(
      type({
        'after?': 'string',
        'before?': 'string',
        'total?': 'boolean',
        'limit?': 'number.integer',
        'service_ids[]?': 'string[]',
      }),
    )
    .output(
      type({
        alert_grouping_settings: type(AlertGroupingSettingSchema)
          .array()
          .describe('The list of alert grouping settings your account has.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlertGroupingSettings: t.procedure
    .input(type({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(type({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertGroupingSettingsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAlertGroupingSettingsId: t.procedure
    .input(type({ id: 'string', alert_grouping_setting: AlertGroupingSettingSchema }))
    .output(type({ alert_grouping_setting: AlertGroupingSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlertGroupingSettingsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
