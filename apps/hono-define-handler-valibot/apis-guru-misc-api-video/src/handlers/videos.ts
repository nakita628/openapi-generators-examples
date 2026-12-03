import { Hono } from 'hono'
import {
  getVideosHandler,
  postVideosHandler,
  getVideosVideoIdHandler,
  deleteVideosVideoIdHandler,
  patchVideosVideoIdHandler,
  getVideosVideoIdCaptionsHandler,
  getVideosVideoIdCaptionsLanguageHandler,
  postVideosVideoIdCaptionsLanguageHandler,
  deleteVideosVideoIdCaptionsLanguageHandler,
  patchVideosVideoIdCaptionsLanguageHandler,
  getVideosVideoIdChaptersHandler,
  getVideosVideoIdChaptersLanguageHandler,
  postVideosVideoIdChaptersLanguageHandler,
  deleteVideosVideoIdChaptersLanguageHandler,
  postVideosVideoIdSourceHandler,
  getVideosVideoIdStatusHandler,
  postVideosVideoIdThumbnailHandler,
  patchVideosVideoIdThumbnailHandler,
} from '../routes'

export const videosHandler = new Hono()
  .get(
    '/videos',
    getVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos',
    postVideosHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:videoId',
    getVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:videoId',
    deleteVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/videos/:videoId',
    patchVideosVideoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:videoId/captions',
    getVideosVideoIdCaptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:videoId/captions/:language',
    getVideosVideoIdCaptionsLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos/:videoId/captions/:language',
    postVideosVideoIdCaptionsLanguageHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:videoId/captions/:language',
    deleteVideosVideoIdCaptionsLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/videos/:videoId/captions/:language',
    patchVideosVideoIdCaptionsLanguageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:videoId/chapters',
    getVideosVideoIdChaptersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:videoId/chapters/:language',
    getVideosVideoIdChaptersLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos/:videoId/chapters/:language',
    postVideosVideoIdChaptersLanguageHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/videos/:videoId/chapters/:language',
    deleteVideosVideoIdChaptersLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos/:videoId/source',
    postVideosVideoIdSourceHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/videos/:videoId/status',
    getVideosVideoIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/videos/:videoId/thumbnail',
    postVideosVideoIdThumbnailHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/videos/:videoId/thumbnail',
    patchVideosVideoIdThumbnailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
