import { Hono } from 'hono'
import {
  getCameraNameHandler,
  getCameraNamePtzInfoHandler,
  getCameraNameLatestExtensionHandler,
  getCameraNameRecordingsFrameTimeSnapshotFormatHandler,
  postCameraNamePlusFrameTimeHandler,
  getCameraNameStartStartTsEndEndTsClipMp4Handler,
  getCameraNameGridJpgHandler,
  deleteCameraNameRegionGridHandler,
  getCameraNameStartStartTsEndEndTsPreviewGifHandler,
  getCameraNameStartStartTsEndEndTsPreviewMp4Handler,
  getCameraNameLabelThumbnailJpgHandler,
  getCameraNameLabelBestJpgHandler,
  getCameraNameLabelClipMp4Handler,
  getCameraNameLabelSnapshotJpgHandler,
  postCameraNameSearchMotionHandler,
  getCameraNameSearchMotionJobIdHandler,
  postCameraNameSearchMotionJobIdCancelHandler,
  getCameraNameRecordingsSummaryHandler,
  getCameraNameRecordingsCoverageHandler,
  getCameraNameRecordingsHandler,
} from '../routes'

export const cameraNameHandler = new Hono()
  .get(
    '/:camera_name',
    getCameraNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/ptz/info',
    getCameraNamePtzInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/latest.:extension',
    getCameraNameLatestExtensionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/recordings/:frame_time/snapshot.:format',
    getCameraNameRecordingsFrameTimeSnapshotFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:camera_name/plus/:frame_time',
    postCameraNamePlusFrameTimeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/start/:start_ts/end/:end_ts/clip.mp4',
    getCameraNameStartStartTsEndEndTsClipMp4Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/grid.jpg',
    getCameraNameGridJpgHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:camera_name/region_grid',
    deleteCameraNameRegionGridHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/start/:start_ts/end/:end_ts/preview.gif',
    getCameraNameStartStartTsEndEndTsPreviewGifHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/start/:start_ts/end/:end_ts/preview.mp4',
    getCameraNameStartStartTsEndEndTsPreviewMp4Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/:label/thumbnail.jpg',
    getCameraNameLabelThumbnailJpgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/:label/best.jpg',
    getCameraNameLabelBestJpgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/:label/clip.mp4',
    getCameraNameLabelClipMp4Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/:label/snapshot.jpg',
    getCameraNameLabelSnapshotJpgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:camera_name/search/motion',
    postCameraNameSearchMotionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/search/motion/:job_id',
    getCameraNameSearchMotionJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:camera_name/search/motion/:job_id/cancel',
    postCameraNameSearchMotionJobIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/recordings/summary',
    getCameraNameRecordingsSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/recordings/coverage',
    getCameraNameRecordingsCoverageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:camera_name/recordings',
    getCameraNameRecordingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
