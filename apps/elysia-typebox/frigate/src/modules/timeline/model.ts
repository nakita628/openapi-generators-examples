import { t, type UnwrapSchema } from 'elysia'

export const TimelineModel = {
  timeline_timeline_getQuery: t.Object({
    camera: t.Optional(t.String({ title: 'Camera', default: 'all' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Limit', default: 100 })),
    source_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Source Id' })),
  }),
  timeline_timeline_getResponse200: t.Unknown(),
  hourly_timeline_timeline_hourly_getQuery: t.Object({
    cameras: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cameras', default: 'all' })),
    labels: t.Optional(t.Union([t.String(), t.Null()], { title: 'Labels', default: 'all' })),
    after: t.Optional(t.Union([t.Number(), t.Null()], { title: 'After' })),
    before: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Before' })),
    limit: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Limit',
        default: 200,
      }),
    ),
    timezone: t.Optional(t.Union([t.String(), t.Null()], { title: 'Timezone', default: 'UTC' })),
  }),
  hourly_timeline_timeline_hourly_getResponse200: t.Unknown(),
} as const

export type TimelineModel = {
  [k in keyof typeof TimelineModel]: UnwrapSchema<(typeof TimelineModel)[k]>
}
