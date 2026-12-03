import { t, type UnwrapSchema } from 'elysia'

export const PresetsModel = {
  retrievePresetParams: t.Object({ presetId: t.String() }),
  upsertPresetParams: t.Object({ presetId: t.String() }),
  deletePresetParams: t.Object({ presetId: t.String() }),
} as const

export type PresetsModel = {
  [k in keyof typeof PresetsModel]: UnwrapSchema<(typeof PresetsModel)[k]>
}
