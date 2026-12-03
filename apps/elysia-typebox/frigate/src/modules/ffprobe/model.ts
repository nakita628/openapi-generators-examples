import { t, type UnwrapSchema } from 'elysia'

export const FfprobeModel = {
  ffprobe_ffprobe_getQuery: t.Object({
    paths: t.Optional(t.String({ title: 'Paths', default: '' })),
    detailed: t.Optional(t.Boolean({ title: 'Detailed', default: false })),
  }),
  ffprobe_ffprobe_getResponse200: t.Unknown(),
  ffprobe_snapshot_ffprobe_snapshot_getQuery: t.Object({
    url: t.Optional(t.String({ title: 'Url', default: '' })),
    timeout: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Timeout', default: 10 })),
  }),
  ffprobe_snapshot_ffprobe_snapshot_getResponse200: t.Unknown(),
} as const

export type FfprobeModel = {
  [k in keyof typeof FfprobeModel]: UnwrapSchema<(typeof FfprobeModel)[k]>
}
