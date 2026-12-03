import { t, type UnwrapSchema } from 'elysia'

export const BestJpgModel = {
  label_thumbnail__camera_name___label__best_jpg_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    label: t.String({ title: 'Label' }),
  }),
  label_thumbnail__camera_name___label__best_jpg_getResponse200: t.Unknown(),
} as const

export type BestJpgModel = {
  [k in keyof typeof BestJpgModel]: UnwrapSchema<(typeof BestJpgModel)[k]>
}
