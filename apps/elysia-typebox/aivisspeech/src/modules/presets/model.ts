import { t, type UnwrapSchema } from 'elysia'
import { PresetSchema } from '../../components/schemas'

export const PresetsModel = {
  get_presetsResponse200: t.Array(PresetSchema, { title: 'Response Get Presets Presets Get' }),
} as const

export type PresetsModel = {
  [k in keyof typeof PresetsModel]: UnwrapSchema<(typeof PresetsModel)[k]>
}
