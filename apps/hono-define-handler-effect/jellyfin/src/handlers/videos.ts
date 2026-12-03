import { Hono } from 'hono'
import {
  getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8Handler,
  postVideosItemIdSubtitlesHandler,
  deleteVideosItemIdSubtitlesIndexHandler,
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexRouteStartPositionTicksStreamRouteFormatHandler,
  getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexStreamRouteFormatHandler,
  getVideosItemIdTrickplayWidthIndexJpgHandler,
  getVideosItemIdTrickplayWidthTilesM3u8Handler,
  getVideosVideoIdMediaSourceIdAttachmentsIndexHandler,
  getVideosItemIdAdditionalPartsHandler,
  deleteVideosItemIdAlternateSourcesHandler,
  getVideosItemIdStreamHandler,
  headVideosItemIdStreamHandler,
  getVideosItemIdStreamContainerHandler,
  headVideosItemIdStreamContainerHandler,
  postVideosMergeVersionsHandler,
} from '../routes'

export const videosHandler = new Hono()
  .get(
    '/Videos/:itemId/:mediaSourceId/Subtitles/:index/subtitles.m3u8',
    getVideosItemIdMediaSourceIdSubtitlesIndexSubtitlesM3u8Handler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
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
    '/Videos/:routeItemId/:routeMediaSourceId/Subtitles/:routeIndex/:routeStartPositionTicks/Stream.:routeFormat',
    getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexRouteStartPositionTicksStreamRouteFormatHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Videos/:routeItemId/:routeMediaSourceId/Subtitles/:routeIndex/Stream.:routeFormat',
    getVideosRouteItemIdRouteMediaSourceIdSubtitlesRouteIndexStreamRouteFormatHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Videos/:itemId/Trickplay/:width/:index.jpg',
    getVideosItemIdTrickplayWidthIndexJpgHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:itemId/Trickplay/:width/tiles.m3u8',
    getVideosItemIdTrickplayWidthTilesM3u8Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:videoId/:mediaSourceId/Attachments/:index',
    getVideosVideoIdMediaSourceIdAttachmentsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Videos/:itemId/AdditionalParts',
    getVideosItemIdAdditionalPartsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Videos/:itemId/AlternateSources',
    deleteVideosItemIdAlternateSourcesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/Videos/:itemId/stream.:container',
    getVideosItemIdStreamContainerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Videos/:itemId/stream.:container',
    headVideosItemIdStreamContainerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Videos/MergeVersions',
    postVideosMergeVersionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
