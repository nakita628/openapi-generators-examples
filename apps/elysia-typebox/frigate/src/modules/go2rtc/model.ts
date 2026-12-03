import { t, type UnwrapSchema } from 'elysia'

export const Go2rtcModel = {
  go2rtc_streams_go2rtc_streams_getResponse200: t.Unknown(),
  go2rtc_camera_stream_go2rtc_streams__stream_name__getParams: t.Object({
    stream_name: t.Union([t.String(), t.Null()], { title: 'Stream Name' }),
  }),
  go2rtc_camera_stream_go2rtc_streams__stream_name__getResponse200: t.Unknown(),
  go2rtc_add_stream_go2rtc_streams__stream_name__putParams: t.Object({
    stream_name: t.String({ title: 'Stream Name' }),
  }),
  go2rtc_add_stream_go2rtc_streams__stream_name__putQuery: t.Object({
    src: t.Optional(t.String({ title: 'Src', default: '' })),
  }),
  go2rtc_add_stream_go2rtc_streams__stream_name__putResponse200: t.Unknown(),
  go2rtc_delete_stream_go2rtc_streams__stream_name__deleteParams: t.Object({
    stream_name: t.String({ title: 'Stream Name' }),
  }),
  go2rtc_delete_stream_go2rtc_streams__stream_name__deleteResponse200: t.Unknown(),
  go2rtc_stream_bitrate_go2rtc_streams__stream_name__bitrate_getParams: t.Object({
    stream_name: t.String({ title: 'Stream Name' }),
  }),
  go2rtc_stream_bitrate_go2rtc_streams__stream_name__bitrate_getResponse200: t.Unknown(),
} as const

export type Go2rtcModel = { [k in keyof typeof Go2rtcModel]: UnwrapSchema<(typeof Go2rtcModel)[k]> }
