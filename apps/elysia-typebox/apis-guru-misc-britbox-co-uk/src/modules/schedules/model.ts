import { t, type UnwrapSchema } from 'elysia'
import { ItemScheduleListSchema } from '../../components/schemas'

export const SchedulesModel = {
  getSchedulesQuery: t.Object({
    channels: t.Array(t.String()),
    date: t.Date(),
    hour: t.Integer({ format: 'int32', minimum: 0, maximum: 23 }),
    duration: t.Integer({ format: 'int32', minimum: -24, maximum: 24 }),
    intersect: t.Optional(t.Boolean({ default: false })),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getSchedulesResponse200: t.Array(ItemScheduleListSchema),
} as const

export type SchedulesModel = {
  [k in keyof typeof SchedulesModel]: UnwrapSchema<(typeof SchedulesModel)[k]>
}
