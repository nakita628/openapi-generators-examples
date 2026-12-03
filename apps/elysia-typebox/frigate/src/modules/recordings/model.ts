import { t, type UnwrapSchema } from 'elysia'

export const RecordingsModel = {
  get_snapshot_from_recording__camera_name__recordings__frame_time__snapshot__format__getParams:
    t.Object({
      camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
      frame_time: t.Number({ title: 'Frame Time' }),
      format: t.UnionEnum(['png', 'jpg'], { title: 'Format', default: undefined }),
    }),
  get_snapshot_from_recording__camera_name__recordings__frame_time__snapshot__format__getQuery:
    t.Object({ height: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Height' })) }),
  get_snapshot_from_recording__camera_name__recordings__frame_time__snapshot__format__getResponse200:
    t.Unknown(),
  get_recordings_storage_usage_recordings_storage_getResponse200: t.Unknown(),
  all_recordings_summary_recordings_summary_getQuery: t.Object({
    timezone: t.Optional(t.String({ title: 'Timezone', default: 'UTC' })),
    cameras: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cameras', default: 'all' })),
  }),
  all_recordings_summary_recordings_summary_getResponse200: t.Unknown(),
  recordings_summary__camera_name__recordings_summary_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
  }),
  recordings_summary__camera_name__recordings_summary_getQuery: t.Object({
    timezone: t.Optional(t.String({ title: 'Timezone', default: 'UTC' })),
  }),
  recordings_summary__camera_name__recordings_summary_getResponse200: t.Unknown(),
  recordings_coverage__camera_name__recordings_coverage_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
  }),
  recordings_coverage__camera_name__recordings_coverage_getQuery: t.Object({
    after: t.Number({ title: 'After' }),
    before: t.Number({ title: 'Before' }),
    timelines: t.Optional(t.Boolean({ title: 'Timelines', default: false })),
  }),
  recordings_coverage__camera_name__recordings_coverage_getResponse200: t.Unknown(),
  recordings__camera_name__recordings_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
  }),
  recordings__camera_name__recordings_getQuery: t.Object({
    after: t.Optional(t.Union([t.Number(), t.Null()], { title: 'After' })),
    before: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Before' })),
  }),
  recordings__camera_name__recordings_getResponse200: t.Unknown(),
  no_recordings_recordings_unavailable_getQuery: t.Object({
    cameras: t.Optional(t.String({ title: 'Cameras', default: 'all' })),
    before: t.Optional(t.Number({ title: 'Before' })),
    after: t.Optional(t.Number({ title: 'After' })),
    scale: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, title: 'Scale', default: 30 }),
    ),
  }),
  no_recordings_recordings_unavailable_getResponse200: t.Array(t.Object({}), {
    title: 'Response No Recordings Recordings Unavailable Get',
  }),
  delete_recordings_recordings_start__start__end__end__deleteParams: t.Object({
    start: t.Number({ title: 'Start', description: 'Start timestamp (unix)' }),
    end: t.Number({ title: 'End', description: 'End timestamp (unix)' }),
  }),
  delete_recordings_recordings_start__start__end__end__deleteQuery: t.Object({
    keep: t.Optional(t.Union([t.String(), t.Null()], { title: 'Keep' })),
    cameras: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cameras', default: 'all' })),
  }),
} as const

export type RecordingsModel = {
  [k in keyof typeof RecordingsModel]: UnwrapSchema<(typeof RecordingsModel)[k]>
}
