import { t, type UnwrapSchema } from 'elysia'

export const ClipMp4Model = {
  label_clip__camera_name___label__clip_mp4_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    label: t.String({ title: 'Label' }),
  }),
  label_clip__camera_name___label__clip_mp4_getResponse200: t.Unknown(),
} as const

export type ClipMp4Model = {
  [k in keyof typeof ClipMp4Model]: UnwrapSchema<(typeof ClipMp4Model)[k]>
}
