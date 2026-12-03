import { Hono } from 'hono'
import {
  getItemsHandler,
  deleteItemsHandler,
  getItemsCountsHandler,
  getItemsFiltersHandler,
  getItemsFilters2Handler,
  postItemsRemoteSearchApplyItemIdHandler,
  postItemsRemoteSearchBookHandler,
  postItemsRemoteSearchBoxSetHandler,
  getItemsRemoteSearchImageHandler,
  postItemsRemoteSearchMovieHandler,
  postItemsRemoteSearchMusicAlbumHandler,
  postItemsRemoteSearchMusicArtistHandler,
  postItemsRemoteSearchMusicVideoHandler,
  postItemsRemoteSearchPersonHandler,
  postItemsRemoteSearchSeriesHandler,
  postItemsRemoteSearchTrailerHandler,
  getItemsIdInstantMixHandler,
  postItemsItemIdHandler,
  deleteItemsItemIdHandler,
  getItemsItemIdAncestorsHandler,
  postItemsItemIdContentTypeHandler,
  getItemsItemIdCriticReviewsHandler,
  getItemsItemIdDownloadHandler,
  getItemsItemIdExternalIdInfosHandler,
  getItemsItemIdFileHandler,
  getItemsItemIdImagesHandler,
  getItemsItemIdImagesImageTypeHandler,
  postItemsItemIdImagesImageTypeHandler,
  deleteItemsItemIdImagesImageTypeHandler,
  headItemsItemIdImagesImageTypeHandler,
  getItemsItemIdImagesImageTypeImageIndexHandler,
  postItemsItemIdImagesImageTypeImageIndexHandler,
  deleteItemsItemIdImagesImageTypeImageIndexHandler,
  headItemsItemIdImagesImageTypeImageIndexHandler,
  postItemsItemIdImagesImageTypeImageIndexIndexHandler,
  getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountHandler,
  headItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountHandler,
  getItemsItemIdMetadataEditorHandler,
  getItemsItemIdPlaybackInfoHandler,
  postItemsItemIdPlaybackInfoHandler,
  postItemsItemIdRefreshHandler,
  getItemsItemIdRemoteImagesHandler,
  postItemsItemIdRemoteImagesDownloadHandler,
  getItemsItemIdRemoteImagesProvidersHandler,
  getItemsItemIdRemoteSearchSubtitlesLanguageHandler,
  postItemsItemIdRemoteSearchSubtitlesSubtitleIdHandler,
  getItemsItemIdSimilarHandler,
  getItemsItemIdThemeMediaHandler,
  getItemsItemIdThemeSongsHandler,
  getItemsItemIdThemeVideosHandler,
} from '../routes'

export const itemsHandler = new Hono()
  .get(
    '/Items',
    getItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Items',
    deleteItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/Counts',
    getItemsCountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/Filters',
    getItemsFiltersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/Filters2',
    getItemsFilters2Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/RemoteSearch/Apply/:itemId',
    postItemsRemoteSearchApplyItemIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/RemoteSearch/Book',
    postItemsRemoteSearchBookHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/RemoteSearch/BoxSet',
    postItemsRemoteSearchBoxSetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/RemoteSearch/Image',
    getItemsRemoteSearchImageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/RemoteSearch/Movie',
    postItemsRemoteSearchMovieHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/RemoteSearch/MusicAlbum',
    postItemsRemoteSearchMusicAlbumHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/RemoteSearch/MusicArtist',
    postItemsRemoteSearchMusicArtistHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/RemoteSearch/MusicVideo',
    postItemsRemoteSearchMusicVideoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/RemoteSearch/Person',
    postItemsRemoteSearchPersonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/RemoteSearch/Series',
    postItemsRemoteSearchSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/RemoteSearch/Trailer',
    postItemsRemoteSearchTrailerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:id/InstantMix',
    getItemsIdInstantMixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/:itemId',
    postItemsItemIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Items/:itemId',
    deleteItemsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/Ancestors',
    getItemsItemIdAncestorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/:itemId/ContentType',
    postItemsItemIdContentTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/CriticReviews',
    getItemsItemIdCriticReviewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/Download',
    getItemsItemIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/ExternalIdInfos',
    getItemsItemIdExternalIdInfosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/File',
    getItemsItemIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/Images',
    getItemsItemIdImagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/Images/:imageType',
    getItemsItemIdImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/:itemId/Images/:imageType',
    postItemsItemIdImagesImageTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Items/:itemId/Images/:imageType',
    deleteItemsItemIdImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Items/:itemId/Images/:imageType',
    headItemsItemIdImagesImageTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/Images/:imageType/:imageIndex',
    getItemsItemIdImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/:itemId/Images/:imageType/:imageIndex',
    postItemsItemIdImagesImageTypeImageIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Items/:itemId/Images/:imageType/:imageIndex',
    deleteItemsItemIdImagesImageTypeImageIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/Items/:itemId/Images/:imageType/:imageIndex',
    headItemsItemIdImagesImageTypeImageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/:itemId/Images/:imageType/:imageIndex/Index',
    postItemsItemIdImagesImageTypeImageIndexIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/Images/:imageType/:imageIndex/:tag/:format/:maxWidth/:maxHeight/:percentPlayed/:unplayedCount',
    getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .on(
    'HEAD',
    '/Items/:itemId/Images/:imageType/:imageIndex/:tag/:format/:maxWidth/:maxHeight/:percentPlayed/:unplayedCount',
    headItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCountHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Items/:itemId/MetadataEditor',
    getItemsItemIdMetadataEditorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/PlaybackInfo',
    getItemsItemIdPlaybackInfoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/:itemId/PlaybackInfo',
    postItemsItemIdPlaybackInfoHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/:itemId/Refresh',
    postItemsItemIdRefreshHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/RemoteImages',
    getItemsItemIdRemoteImagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/:itemId/RemoteImages/Download',
    postItemsItemIdRemoteImagesDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/RemoteImages/Providers',
    getItemsItemIdRemoteImagesProvidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/RemoteSearch/Subtitles/:language',
    getItemsItemIdRemoteSearchSubtitlesLanguageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Items/:itemId/RemoteSearch/Subtitles/:subtitleId',
    postItemsItemIdRemoteSearchSubtitlesSubtitleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/Similar',
    getItemsItemIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/ThemeMedia',
    getItemsItemIdThemeMediaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/ThemeSongs',
    getItemsItemIdThemeSongsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Items/:itemId/ThemeVideos',
    getItemsItemIdThemeVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
