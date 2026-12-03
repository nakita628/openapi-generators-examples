import { t, type UnwrapSchema } from 'elysia'

export const ThumbnailJpgModel = {
  label_thumbnail__camera_name___label__thumbnail_jpg_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    label: t.String({ title: 'Label' }),
  }),
  label_thumbnail__camera_name___label__thumbnail_jpg_getResponse200: t.Unknown(),
} as const

export type ThumbnailJpgModel = {
  [k in keyof typeof ThumbnailJpgModel]: UnwrapSchema<(typeof ThumbnailJpgModel)[k]>
}
