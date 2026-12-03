import { t, type UnwrapSchema } from 'elysia'
import { SettingThresholdModelGetSchema } from '../../components/schemas'

export const ThresholdSettingsModel = {
  get_settings_threshold_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_settings_threshold_resourceResponse200: t.Array(SettingThresholdModelGetSchema),
  get_setting_threshold_resourceParams: t.Object({ scope: t.String() }),
  get_setting_threshold_resourceQuery: t.Object({
    default: t.Optional(t.Boolean({ default: false })),
  }),
  get_setting_threshold_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_setting_threshold_resourceParams: t.Object({ scope: t.String() }),
  patch_setting_threshold_resourceParams: t.Object({ scope: t.String() }),
  patch_setting_threshold_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type ThresholdSettingsModel = {
  [k in keyof typeof ThresholdSettingsModel]: UnwrapSchema<(typeof ThresholdSettingsModel)[k]>
}
