import { Hono } from 'hono'
import {
  getVodCameraNameStartStartTsEndEndTsHandler,
  getVodYearMonthDayHourCameraNameHandler,
  getVodYearMonthDayHourCameraNameTzNameHandler,
  getVodEventEventIdHandler,
  getVodClipCameraNameStartStartTsEndEndTsHandler,
  getVodCameraNameStreamStartStartTsEndEndTsHandler,
} from '../routes'

export const vodHandler = new Hono()
  .get(
    '/vod/:camera_name/start/:start_ts/end/:end_ts',
    getVodCameraNameStartStartTsEndEndTsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vod/:year_month/:day/:hour/:camera_name',
    getVodYearMonthDayHourCameraNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vod/:year_month/:day/:hour/:camera_name/:tz_name',
    getVodYearMonthDayHourCameraNameTzNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vod/event/:event_id',
    getVodEventEventIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vod/clip/:camera_name/start/:start_ts/end/:end_ts',
    getVodClipCameraNameStartStartTsEndEndTsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vod/:camera_name/:stream/start/:start_ts/end/:end_ts',
    getVodCameraNameStreamStartStartTsEndEndTsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
