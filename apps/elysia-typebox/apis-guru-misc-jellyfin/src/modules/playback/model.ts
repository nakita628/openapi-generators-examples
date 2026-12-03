import { t, type UnwrapSchema } from 'elysia'

export const PlaybackModel = {
  GetBitrateTestBytesQuery: t.Object({
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The bitrate. Defaults to 102400.',
        default: 102400,
      }),
    ),
  }),
} as const

export type PlaybackModel = {
  [k in keyof typeof PlaybackModel]: UnwrapSchema<(typeof PlaybackModel)[k]>
}
