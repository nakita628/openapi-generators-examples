import { Hono } from 'hono'
import {
  getGo2rtcStreamsHandler,
  getGo2rtcStreamsStreamNameHandler,
  putGo2rtcStreamsStreamNameHandler,
  deleteGo2rtcStreamsStreamNameHandler,
  getGo2rtcStreamsStreamNameBitrateHandler,
} from '../routes'

export const go2rtcHandler = new Hono()
  .get(
    '/go2rtc/streams',
    getGo2rtcStreamsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/go2rtc/streams/:stream_name',
    getGo2rtcStreamsStreamNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/go2rtc/streams/:stream_name',
    putGo2rtcStreamsStreamNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/go2rtc/streams/:stream_name',
    deleteGo2rtcStreamsStreamNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/go2rtc/streams/:stream_name/bitrate',
    getGo2rtcStreamsStreamNameBitrateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
