import { t, type UnwrapSchema } from 'elysia'

export const EmotionModel = {
  emotionQuery: t.Object({ all: t.Optional(t.Boolean({ default: false })) }),
} as const

export type EmotionModel = {
  [k in keyof typeof EmotionModel]: UnwrapSchema<(typeof EmotionModel)[k]>
}
