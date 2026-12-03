import { t, type UnwrapSchema } from 'elysia'
import { PreviewModelSchema } from '../../components/schemas'

export const PreviewModel = {
  preview_ts_preview__camera_name__start__start_ts__end__end_ts__getParams: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
    start_ts: t.Number({ title: 'Start Ts' }),
    end_ts: t.Number({ title: 'End Ts' }),
  }),
  preview_ts_preview__camera_name__start__start_ts__end__end_ts__getResponse200: t.Array(
    PreviewModelSchema,
    { title: 'Response Preview Ts Preview  Camera Name  Start  Start Ts End  End Ts  Get' },
  ),
  preview_hour_preview__year_month___day___hour___camera_name___tz_name__getParams: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
    day: t.Integer({ maximum: 9007199254740991, title: 'Day' }),
    hour: t.Integer({ maximum: 9007199254740991, title: 'Hour' }),
    tz_name: t.String({ title: 'Tz Name' }),
  }),
  preview_hour_preview__year_month___day___hour___camera_name___tz_name__getResponse200: t.Array(
    PreviewModelSchema,
    { title: 'Response Preview Hour Preview  Year Month   Day   Hour Camera Name   Tz Name  Get' },
  ),
  get_preview_frames_from_cache_preview__camera_name__start__start_ts__end__end_ts__frames_getParams:
    t.Object({
      camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
      start_ts: t.Number({ title: 'Start Ts' }),
      end_ts: t.Number({ title: 'End Ts' }),
    }),
  get_preview_frames_from_cache_preview__camera_name__start__start_ts__end__end_ts__frames_getResponse200:
    t.Array(t.String(), {
      title:
        'Response Get Preview Frames From Cache Preview  Camera Name  Start  Start Ts  End  End Ts  Frames Get',
    }),
  preview_thumbnail_preview__file_name__thumbnail_webp_getParams: t.Object({
    camera_name: t.String({ title: 'File Name' }),
  }),
  preview_thumbnail_preview__file_name__thumbnail_webp_getResponse200: t.Unknown(),
  preview_thumbnail_preview__file_name__thumbnail_jpg_getParams: t.Object({
    camera_name: t.String({ title: 'File Name' }),
  }),
  preview_thumbnail_preview__file_name__thumbnail_jpg_getResponse200: t.Unknown(),
} as const

export type PreviewModel = {
  [k in keyof typeof PreviewModel]: UnwrapSchema<(typeof PreviewModel)[k]>
}
