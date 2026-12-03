import { t, type UnwrapSchema } from 'elysia'

export const AudioLabelsModel = {
  get_audio_labels_audio_labels_getResponse200: t.Unknown(),
} as const

export type AudioLabelsModel = {
  [k in keyof typeof AudioLabelsModel]: UnwrapSchema<(typeof AudioLabelsModel)[k]>
}
