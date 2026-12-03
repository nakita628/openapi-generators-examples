import { Hono } from 'hono'
import {
  postExportCameraNameStartStartTimeEndEndTimeHandler,
  patchExportEventIdRenameHandler,
  postExportCustomCameraNameStartStartTimeEndEndTimeHandler,
} from '../routes'

export const exportHandler = new Hono()
  .post(
    '/export/:camera_name/start/:start_time/end/:end_time',
    postExportCameraNameStartStartTimeEndEndTimeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/export/:event_id/rename',
    patchExportEventIdRenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/export/custom/:camera_name/start/:start_time/end/:end_time',
    postExportCustomCameraNameStartStartTimeEndEndTimeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
