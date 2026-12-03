import { t, type UnwrapSchema } from 'elysia'

export const DeletePresetModel = {
  delete_presetQuery: t.Object({
    id: t.Integer({
      maximum: 9007199254740991,
      title: 'Id',
      description: '削除するプリセットのプリセットID',
    }),
  }),
} as const

export type DeletePresetModel = {
  [k in keyof typeof DeletePresetModel]: UnwrapSchema<(typeof DeletePresetModel)[k]>
}
