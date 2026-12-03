import { t, type UnwrapSchema } from 'elysia'

export const UpdatePresetModel = {
  update_presetResponse200: t.Integer({
    maximum: 9007199254740991,
    title: 'Response Update Preset Update Preset Post',
  }),
} as const

export type UpdatePresetModel = {
  [k in keyof typeof UpdatePresetModel]: UnwrapSchema<(typeof UpdatePresetModel)[k]>
}
