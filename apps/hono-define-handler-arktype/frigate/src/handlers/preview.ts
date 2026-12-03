import { Hono } from 'hono'
import {
  getPreviewCameraNameStartStartTsEndEndTsHandler,
  getPreviewYearMonthDayHourCameraNameTzNameHandler,
  getPreviewCameraNameStartStartTsEndEndTsFramesHandler,
  getPreviewFileNameThumbnailWebpHandler,
  getPreviewFileNameThumbnailJpgHandler,
} from '../routes'

export const previewHandler = new Hono()
  .get(
    '/preview/:camera_name/start/:start_ts/end/:end_ts',
    getPreviewCameraNameStartStartTsEndEndTsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preview/:year_month/:day/:hour/:camera_name/:tz_name',
    getPreviewYearMonthDayHourCameraNameTzNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preview/:camera_name/start/:start_ts/end/:end_ts/frames',
    getPreviewCameraNameStartStartTsEndEndTsFramesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preview/:file_name/thumbnail.webp',
    getPreviewFileNameThumbnailWebpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preview/:file_name/thumbnail.jpg',
    getPreviewFileNameThumbnailJpgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
