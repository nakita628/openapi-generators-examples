import { t, type UnwrapSchema } from 'elysia'

export const PlaybackModel = {
  GetBitrateTestBytesQuery: t.Object({
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100000000, default: 102400 }),
    ),
  }),
} as const

export type PlaybackModel = {
  [k in keyof typeof PlaybackModel]: UnwrapSchema<(typeof PlaybackModel)[k]>
}
