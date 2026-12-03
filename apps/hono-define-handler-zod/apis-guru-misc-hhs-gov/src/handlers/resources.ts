import { Hono } from 'hono'
import {
  getResourcesCampaignsJsonHandler,
  getResourcesCampaignsIdJsonHandler,
  getResourcesCampaignsIdMediaJsonHandler,
  getResourcesCampaignsIdSyndicateFormatHandler,
  getResourcesLanguagesJsonHandler,
  getResourcesLanguagesIdJsonHandler,
  getResourcesMediaJsonHandler,
  getResourcesMediaFeaturedJsonHandler,
  getResourcesMediaMostPopularMediaFormatHandler,
  getResourcesMediaSearchResultsJsonHandler,
  getResourcesMediaIdJsonHandler,
  getResourcesMediaIdContentHandler,
  getResourcesMediaIdEmbedJsonHandler,
  getResourcesMediaIdPreviewJpgHandler,
  getResourcesMediaIdRelatedMediaFormatHandler,
  getResourcesMediaIdSyndicateFormatHandler,
  getResourcesMediaIdThumbnailJpgHandler,
  getResourcesMediaIdYoutubeMetaDataJsonHandler,
  getResourcesMediaTypesFormatHandler,
  getResourcesSourcesJsonHandler,
  getResourcesSourcesIdJsonHandler,
  getResourcesSourcesIdSyndicateFormatHandler,
  getResourcesTagsFormatHandler,
  getResourcesTagsTagLanguagesFormatHandler,
  getResourcesTagsTagTypesFormatHandler,
  getResourcesTagsIdFormatHandler,
  getResourcesTagsIdMediaFormatHandler,
  getResourcesTagsIdRelatedFormatHandler,
  getResourcesTagsIdSyndicateFormatHandler,
  getResourcesUserMediaListsIdJsonHandler,
} from '../routes'

export const resourcesHandler = new Hono()
  .get(
    '/resources/campaigns.json',
    getResourcesCampaignsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/campaigns/:id.json',
    getResourcesCampaignsIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/campaigns/:id/media.json',
    getResourcesCampaignsIdMediaJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/campaigns/:id/syndicate.:format',
    getResourcesCampaignsIdSyndicateFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/languages.json',
    getResourcesLanguagesJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/languages/:id.json',
    getResourcesLanguagesIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media.json',
    getResourcesMediaJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media/featured.json',
    getResourcesMediaFeaturedJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media/mostPopularMedia.:format',
    getResourcesMediaMostPopularMediaFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media/searchResults.json',
    getResourcesMediaSearchResultsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media/:id.json',
    getResourcesMediaIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media/:id/content',
    getResourcesMediaIdContentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media/:id/embed.json',
    getResourcesMediaIdEmbedJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media/:id/preview.jpg',
    getResourcesMediaIdPreviewJpgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media/:id/relatedMedia.:format',
    getResourcesMediaIdRelatedMediaFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media/:id/syndicate.:format',
    getResourcesMediaIdSyndicateFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media/:id/thumbnail.jpg',
    getResourcesMediaIdThumbnailJpgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/media/:id/youtubeMetaData.json',
    getResourcesMediaIdYoutubeMetaDataJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/mediaTypes.:format',
    getResourcesMediaTypesFormatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/sources.json',
    getResourcesSourcesJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/sources/:id.json',
    getResourcesSourcesIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/sources/:id/syndicate.:format',
    getResourcesSourcesIdSyndicateFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/tags.:format',
    getResourcesTagsFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/tags/tagLanguages.:format',
    getResourcesTagsTagLanguagesFormatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/tags/tagTypes.:format',
    getResourcesTagsTagTypesFormatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/tags/:id.:format',
    getResourcesTagsIdFormatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/tags/:id/media.:format',
    getResourcesTagsIdMediaFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/tags/:id/related.:format',
    getResourcesTagsIdRelatedFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/tags/:id/syndicate.:format',
    getResourcesTagsIdSyndicateFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/userMediaLists/:id.json',
    getResourcesUserMediaListsIdJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
