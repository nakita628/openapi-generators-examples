import { Hono } from 'hono'
import {
  deleteVideosActiveEncodingsHandler,
  postVideosMergeVersionsHandler,
  getVideosItemIdAdditionalPartsHandler,
  deleteVideosItemIdAlternateSourcesHandler,
  postVideosItemIdSubtitlesHandler,
  deleteVideosItemIdSubtitlesIndexHandler,
  getVideosItemIdHlsPlaylistIdStreamM3u8Handler,
  getVideosItemIdHlsPlaylistIdSegmentIdSegmentContainerHandler,
  getVideosItemIdHls1PlaylistIdSegmentIdContainerHandler,
  getVideosItemIdLiveM3u8Handler,
  getVideosItemIdMainM3u8Handler,
  getVideosItemIdMasterM3u8Handler,
  headVideosItemIdMasterM3u8Handler,
  getVideosItemIdStreamHandler,
  headVideosItemIdStreamHandler,
  getVideosItemIdMediaSourceIdSubtitlesIndexStreamFormatHandler,
  getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8Handler,
  getVideosItemIdMediaSourceIdSubtitlesIndexStartPositionTicksStreamFormatHandler,
  getVideosItemIdStreamContainerHandler,
  headVideosItemIdStreamContainerHandler,
  getVideosVideoIdMediaSourceIdAttachmentsIndexHandler,
} from '../routes'

export const videosHandler = new Hono()
  .delete(
    '/Videos/ActiveEncodings',
    deleteVideosActiveEncodingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Videos/MergeVersions',
    postVideosMergeVersionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:itemId/AdditionalParts',
    getVideosItemIdAdditionalPartsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Videos/:itemId/AlternateSources',
    deleteVideosItemIdAlternateSourcesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Videos/:itemId/Subtitles',
    postVideosItemIdSubtitlesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Videos/:itemId/Subtitles/:index',
    deleteVideosItemIdSubtitlesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:itemId/hls/:playlistId/stream.m3u8',
    getVideosItemIdHlsPlaylistIdStreamM3u8Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:itemId/hls/:playlistId/:segmentId.:segmentContainer',
    getVideosItemIdHlsPlaylistIdSegmentIdSegmentContainerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:itemId/hls1/:playlistId/:segmentId.:container',
    getVideosItemIdHls1PlaylistIdSegmentIdContainerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:itemId/live.m3u8',
    getVideosItemIdLiveM3u8Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:itemId/main.m3u8',
    getVideosItemIdMainM3u8Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:itemId/master.m3u8',
    getVideosItemIdMasterM3u8Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Videos/:itemId/master.m3u8',
    headVideosItemIdMasterM3u8Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:itemId/stream',
    getVideosItemIdStreamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Videos/:itemId/stream',
    headVideosItemIdStreamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:itemId/:mediaSourceId/Subtitles/:index/Stream.:format',
    getVideosItemIdMediaSourceIdSubtitlesIndexStreamFormatHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Videos/:itemId/:mediaSourceId/Subtitles/:index/subtitles.m3u8',
    getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8Handler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Videos/:itemId/:mediaSourceId/Subtitles/:index/:startPositionTicks/Stream.:format',
    getVideosItemIdMediaSourceIdSubtitlesIndexStartPositionTicksStreamFormatHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Videos/:itemId/:stream.:container',
    getVideosItemIdStreamContainerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Videos/:itemId/:stream.:container',
    headVideosItemIdStreamContainerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:videoId/:mediaSourceId/Attachments/:index',
    getVideosVideoIdMediaSourceIdAttachmentsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
