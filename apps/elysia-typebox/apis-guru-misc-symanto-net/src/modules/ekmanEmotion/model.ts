import { t, type UnwrapSchema } from 'elysia'

export const EkmanEmotionModel = {
  ekmanEmotionQuery: t.Object({ all: t.Optional(t.Boolean({ default: false })) }),
} as const

export type EkmanEmotionModel = {
  [k in keyof typeof EkmanEmotionModel]: UnwrapSchema<(typeof EkmanEmotionModel)[k]>
}
