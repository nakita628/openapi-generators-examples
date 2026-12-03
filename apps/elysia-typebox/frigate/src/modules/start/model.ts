import { t, type UnwrapSchema } from 'elysia'

export const StartModel = {
  recording_clip__camera_name__start__start_ts__end__end_ts__clip_mp4_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    start_ts: t.Number({ title: 'Start Ts' }),
    end_ts: t.Number({ title: 'End Ts' }),
  }),
  recording_clip__camera_name__start__start_ts__end__end_ts__clip_mp4_getResponse200: t.Unknown(),
  preview_gif__camera_name__start__start_ts__end__end_ts__preview_gif_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    start_ts: t.Number({ title: 'Start Ts' }),
    end_ts: t.Number({ title: 'End Ts' }),
  }),
  preview_gif__camera_name__start__start_ts__end__end_ts__preview_gif_getQuery: t.Object({
    max_cache_age: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Max Cache Age',
        description: 'Max cache age in seconds. Default 30 days in seconds.',
        default: 2592000,
      }),
    ),
  }),
  preview_gif__camera_name__start__start_ts__end__end_ts__preview_gif_getResponse200: t.Unknown(),
  preview_mp4__camera_name__start__start_ts__end__end_ts__preview_mp4_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    start_ts: t.Number({ title: 'Start Ts' }),
    end_ts: t.Number({ title: 'End Ts' }),
  }),
  preview_mp4__camera_name__start__start_ts__end__end_ts__preview_mp4_getQuery: t.Object({
    max_cache_age: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Max Cache Age',
        description: 'Max cache age in seconds. Default 7 days in seconds.',
        default: 604800,
      }),
    ),
  }),
  preview_mp4__camera_name__start__start_ts__end__end_ts__preview_mp4_getResponse200: t.Unknown(),
} as const

export type StartModel = { [k in keyof typeof StartModel]: UnwrapSchema<(typeof StartModel)[k]> }
