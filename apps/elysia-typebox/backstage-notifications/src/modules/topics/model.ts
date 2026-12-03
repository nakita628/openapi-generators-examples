import { t, type UnwrapSchema } from 'elysia'

export const TopicsModel = {
  GetTopicsQuery: t.Object({
    search: t.Optional(t.String()),
    read: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    saved: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    createdAfter: t.Optional(t.String()),
    minimumSeverity: t.Optional(
      t.UnionEnum(['critical', 'high', 'normal', 'low'], { default: undefined }),
    ),
  }),
} as const

export type TopicsModel = { [k in keyof typeof TopicsModel]: UnwrapSchema<(typeof TopicsModel)[k]> }
