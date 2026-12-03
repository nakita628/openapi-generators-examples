import { t, type UnwrapSchema } from 'elysia'

export const AddPresetModel = {
  add_presetResponse200: t.Integer({
    maximum: 9007199254740991,
    title: 'Response Add Preset Add Preset Post',
  }),
} as const

export type AddPresetModel = {
  [k in keyof typeof AddPresetModel]: UnwrapSchema<(typeof AddPresetModel)[k]>
}
