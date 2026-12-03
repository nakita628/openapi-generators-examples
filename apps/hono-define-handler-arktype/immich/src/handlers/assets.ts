import { Hono } from 'hono'
import {
  putAssetsHandler,
  postAssetsHandler,
  deleteAssetsHandler,
  postAssetsBulkUploadCheckHandler,
  putAssetsCopyHandler,
  postAssetsJobsHandler,
  putAssetsMetadataHandler,
  deleteAssetsMetadataHandler,
  getAssetsStatisticsHandler,
  getAssetsIdHandler,
  putAssetsIdHandler,
  getAssetsIdEditsHandler,
  putAssetsIdEditsHandler,
  deleteAssetsIdEditsHandler,
  getAssetsIdMetadataHandler,
  putAssetsIdMetadataHandler,
  getAssetsIdMetadataKeyHandler,
  deleteAssetsIdMetadataKeyHandler,
  getAssetsIdOcrHandler,
  getAssetsIdOriginalHandler,
  getAssetsIdThumbnailHandler,
  getAssetsIdVideoPlaybackHandler,
  getAssetsIdVideoStreamMainM3u8Handler,
  deleteAssetsIdVideoStreamSessionIdHandler,
  getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8Handler,
  getAssetsIdVideoStreamSessionIdVariantIndexFilenameHandler,
} from '../routes'

export const assetsHandler = new Hono()
  .put(
    '/assets',
    putAssetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets',
    postAssetsHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assets',
    deleteAssetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/bulk-upload-check',
    postAssetsBulkUploadCheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/assets/copy',
    putAssetsCopyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/jobs',
    postAssetsJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/assets/metadata',
    putAssetsMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assets/metadata',
    deleteAssetsMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/statistics',
    getAssetsStatisticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id',
    getAssetsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/assets/:id',
    putAssetsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id/edits',
    getAssetsIdEditsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/assets/:id/edits',
    putAssetsIdEditsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assets/:id/edits',
    deleteAssetsIdEditsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id/metadata',
    getAssetsIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/assets/:id/metadata',
    putAssetsIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id/metadata/:key',
    getAssetsIdMetadataKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assets/:id/metadata/:key',
    deleteAssetsIdMetadataKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id/ocr',
    getAssetsIdOcrHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id/original',
    getAssetsIdOriginalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id/thumbnail',
    getAssetsIdThumbnailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id/video/playback',
    getAssetsIdVideoPlaybackHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id/video/stream/main.m3u8',
    getAssetsIdVideoStreamMainM3u8Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assets/:id/video/stream/:sessionId',
    deleteAssetsIdVideoStreamSessionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:id/video/stream/:sessionId/:variantIndex/playlist.m3u8',
    getAssetsIdVideoStreamSessionIdVariantIndexPlaylistM3u8Handler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/assets/:id/video/stream/:sessionId/:variantIndex/:filename',
    getAssetsIdVideoStreamSessionIdVariantIndexFilenameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
