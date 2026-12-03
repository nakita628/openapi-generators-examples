import { t, type UnwrapSchema } from 'elysia'
import { SamplingModelGetSchema } from '../../components/schemas'

export const SamplingSettingsModel = {
  get_setting_samplings_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_setting_samplings_resourceResponse200: t.Array(SamplingModelGetSchema),
  get_setting_sampling_resourceParams: t.Object({ scope: t.String() }),
  get_setting_sampling_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_setting_sampling_resourceParams: t.Object({ scope: t.String() }),
  patch_setting_sampling_resourceParams: t.Object({ scope: t.String() }),
  patch_setting_sampling_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type SamplingSettingsModel = {
  [k in keyof typeof SamplingSettingsModel]: UnwrapSchema<(typeof SamplingSettingsModel)[k]>
}
