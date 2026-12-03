import { t, type UnwrapSchema } from 'elysia'
import { PredictorModelGetSchema } from '../../components/schemas'

export const PredictorSettingsModel = {
  get_predictor_settings_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_predictor_settings_resourceResponse200: t.Array(PredictorModelGetSchema),
  get_predictor_setting_resourceParams: t.Object({ scope: t.String() }),
  get_predictor_setting_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_predictor_setting_resourceParams: t.Object({ scope: t.String() }),
  patch_predictor_setting_resourceParams: t.Object({ scope: t.String() }),
  patch_predictor_setting_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type PredictorSettingsModel = {
  [k in keyof typeof PredictorSettingsModel]: UnwrapSchema<(typeof PredictorSettingsModel)[k]>
}
