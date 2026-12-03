import { Hono } from 'hono'
import {
  getV2AiAudioDescriptorsHandler,
  getV2AiAudioInstrumentsHandler,
  getV2AiAudioRendersHandler,
  postV2AiAudioRendersHandler,
  getV2AudioHandler,
  getV2AudioCollectionsHandler,
  postV2AudioCollectionsHandler,
  getV2AudioCollectionsIdHandler,
  postV2AudioCollectionsIdHandler,
  deleteV2AudioCollectionsIdHandler,
  getV2AudioCollectionsIdItemsHandler,
  postV2AudioCollectionsIdItemsHandler,
  deleteV2AudioCollectionsIdItemsHandler,
  getV2AudioGenresHandler,
  getV2AudioInstrumentsHandler,
  getV2AudioLicensesHandler,
  postV2AudioLicensesHandler,
  postV2AudioLicensesIdDownloadsHandler,
  getV2AudioMoodsHandler,
  getV2AudioSearchHandler,
  getV2AudioIdHandler,
  postV2BulkSearchImagesHandler,
  getV2CatalogCollectionsHandler,
  postV2CatalogCollectionsHandler,
  deleteV2CatalogCollectionsCollectionIdHandler,
  patchV2CatalogCollectionsCollectionIdHandler,
  postV2CatalogCollectionsCollectionIdItemsHandler,
  deleteV2CatalogCollectionsCollectionIdItemsHandler,
  getV2CatalogSearchHandler,
  getV2ContributorsHandler,
  getV2ContributorsContributorIdHandler,
  getV2ContributorsContributorIdCollectionsHandler,
  getV2ContributorsContributorIdCollectionsIdHandler,
  getV2ContributorsContributorIdCollectionsIdItemsHandler,
  postV2CvImagesHandler,
  getV2CvKeywordsHandler,
  getV2CvSimilarImagesHandler,
  getV2CvSimilarVideosHandler,
  getV2EditorialCategoriesHandler,
  getV2EditorialImagesCategoriesHandler,
  getV2EditorialImagesLicensesHandler,
  postV2EditorialImagesLicensesHandler,
  getV2EditorialImagesLivefeedsHandler,
  getV2EditorialImagesLivefeedsIdHandler,
  getV2EditorialImagesLivefeedsIdItemsHandler,
  getV2EditorialImagesSearchHandler,
  getV2EditorialImagesUpdatedHandler,
  getV2EditorialImagesIdHandler,
  postV2EditorialLicensesHandler,
  getV2EditorialLivefeedsHandler,
  getV2EditorialLivefeedsIdHandler,
  getV2EditorialLivefeedsIdItemsHandler,
  getV2EditorialSearchHandler,
  getV2EditorialUpdatedHandler,
  getV2EditorialVideosCategoriesHandler,
  getV2EditorialVideosLicensesHandler,
  postV2EditorialVideosLicensesHandler,
  getV2EditorialVideosSearchHandler,
  getV2EditorialVideosIdHandler,
  getV2EditorialIdHandler,
  getV2ImagesHandler,
  postV2ImagesHandler,
  getV2ImagesCategoriesHandler,
  getV2ImagesCollectionsHandler,
  postV2ImagesCollectionsHandler,
  getV2ImagesCollectionsFeaturedHandler,
  getV2ImagesCollectionsFeaturedIdHandler,
  getV2ImagesCollectionsFeaturedIdItemsHandler,
  getV2ImagesCollectionsIdHandler,
  postV2ImagesCollectionsIdHandler,
  deleteV2ImagesCollectionsIdHandler,
  getV2ImagesCollectionsIdItemsHandler,
  postV2ImagesCollectionsIdItemsHandler,
  deleteV2ImagesCollectionsIdItemsHandler,
  getV2ImagesLicensesHandler,
  postV2ImagesLicensesHandler,
  postV2ImagesLicensesIdDownloadsHandler,
  getV2ImagesRecommendationsHandler,
  getV2ImagesSearchHandler,
  getV2ImagesSearchSuggestionsHandler,
  postV2ImagesSearchSuggestionsHandler,
  getV2ImagesUpdatedHandler,
  getV2ImagesIdHandler,
  getV2ImagesIdSimilarHandler,
  postV2OauthAccessTokenHandler,
  getV2OauthAuthorizeHandler,
  getV2SfxHandler,
  getV2SfxLicensesHandler,
  postV2SfxLicensesHandler,
  postV2SfxLicensesIdDownloadsHandler,
  getV2SfxSearchHandler,
  getV2SfxIdHandler,
  getV2TestHandler,
  getV2TestValidateHandler,
  getV2UserHandler,
  getV2UserAccessTokenHandler,
  getV2UserSubscriptionsHandler,
  getV2VideosHandler,
  getV2VideosCategoriesHandler,
  getV2VideosCollectionsHandler,
  postV2VideosCollectionsHandler,
  getV2VideosCollectionsFeaturedHandler,
  getV2VideosCollectionsFeaturedIdHandler,
  getV2VideosCollectionsFeaturedIdItemsHandler,
  getV2VideosCollectionsIdHandler,
  postV2VideosCollectionsIdHandler,
  deleteV2VideosCollectionsIdHandler,
  getV2VideosCollectionsIdItemsHandler,
  postV2VideosCollectionsIdItemsHandler,
  deleteV2VideosCollectionsIdItemsHandler,
  getV2VideosLicensesHandler,
  postV2VideosLicensesHandler,
  postV2VideosLicensesIdDownloadsHandler,
  getV2VideosSearchHandler,
  getV2VideosSearchSuggestionsHandler,
  getV2VideosUpdatedHandler,
  getV2VideosIdHandler,
  getV2VideosIdSimilarHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/ai/audio/descriptors',
    getV2AiAudioDescriptorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/ai/audio/instruments',
    getV2AiAudioInstrumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/ai/audio/renders',
    getV2AiAudioRendersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/ai/audio/renders',
    postV2AiAudioRendersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/audio',
    getV2AudioHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/audio/collections',
    getV2AudioCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/audio/collections',
    postV2AudioCollectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/audio/collections/:id',
    getV2AudioCollectionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/audio/collections/:id',
    postV2AudioCollectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/audio/collections/:id',
    deleteV2AudioCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/audio/collections/:id/items',
    getV2AudioCollectionsIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/audio/collections/:id/items',
    postV2AudioCollectionsIdItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/audio/collections/:id/items',
    deleteV2AudioCollectionsIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/audio/genres',
    getV2AudioGenresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/audio/instruments',
    getV2AudioInstrumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/audio/licenses',
    getV2AudioLicensesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/audio/licenses',
    postV2AudioLicensesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/audio/licenses/:id/downloads',
    postV2AudioLicensesIdDownloadsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/audio/moods',
    getV2AudioMoodsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/audio/search',
    getV2AudioSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/audio/:id',
    getV2AudioIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bulk_search/images',
    postV2BulkSearchImagesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/catalog/collections',
    getV2CatalogCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/catalog/collections',
    postV2CatalogCollectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/catalog/collections/:collection_id',
    deleteV2CatalogCollectionsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/catalog/collections/:collection_id',
    patchV2CatalogCollectionsCollectionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/catalog/collections/:collection_id/items',
    postV2CatalogCollectionsCollectionIdItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/catalog/collections/:collection_id/items',
    deleteV2CatalogCollectionsCollectionIdItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/catalog/search',
    getV2CatalogSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/contributors',
    getV2ContributorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/contributors/:contributor_id',
    getV2ContributorsContributorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/contributors/:contributor_id/collections',
    getV2ContributorsContributorIdCollectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/contributors/:contributor_id/collections/:id',
    getV2ContributorsContributorIdCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/contributors/:contributor_id/collections/:id/items',
    getV2ContributorsContributorIdCollectionsIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/cv/images',
    postV2CvImagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/cv/keywords',
    getV2CvKeywordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/cv/similar/images',
    getV2CvSimilarImagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/cv/similar/videos',
    getV2CvSimilarVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/categories',
    getV2EditorialCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/images/categories',
    getV2EditorialImagesCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/images/licenses',
    getV2EditorialImagesLicensesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/editorial/images/licenses',
    postV2EditorialImagesLicensesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/images/livefeeds',
    getV2EditorialImagesLivefeedsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/images/livefeeds/:id',
    getV2EditorialImagesLivefeedsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/images/livefeeds/:id/items',
    getV2EditorialImagesLivefeedsIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/images/search',
    getV2EditorialImagesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/images/updated',
    getV2EditorialImagesUpdatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/images/:id',
    getV2EditorialImagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/editorial/licenses',
    postV2EditorialLicensesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/livefeeds',
    getV2EditorialLivefeedsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/livefeeds/:id',
    getV2EditorialLivefeedsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/livefeeds/:id/items',
    getV2EditorialLivefeedsIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/search',
    getV2EditorialSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/updated',
    getV2EditorialUpdatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/videos/categories',
    getV2EditorialVideosCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/videos/licenses',
    getV2EditorialVideosLicensesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/editorial/videos/licenses',
    postV2EditorialVideosLicensesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/videos/search',
    getV2EditorialVideosSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/videos/:id',
    getV2EditorialVideosIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/editorial/:id',
    getV2EditorialIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images',
    getV2ImagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/images',
    postV2ImagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/categories',
    getV2ImagesCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/collections',
    getV2ImagesCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/images/collections',
    postV2ImagesCollectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/collections/featured',
    getV2ImagesCollectionsFeaturedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/collections/featured/:id',
    getV2ImagesCollectionsFeaturedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/collections/featured/:id/items',
    getV2ImagesCollectionsFeaturedIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/collections/:id',
    getV2ImagesCollectionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/images/collections/:id',
    postV2ImagesCollectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/images/collections/:id',
    deleteV2ImagesCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/collections/:id/items',
    getV2ImagesCollectionsIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/images/collections/:id/items',
    postV2ImagesCollectionsIdItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/images/collections/:id/items',
    deleteV2ImagesCollectionsIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/licenses',
    getV2ImagesLicensesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/images/licenses',
    postV2ImagesLicensesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/images/licenses/:id/downloads',
    postV2ImagesLicensesIdDownloadsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/recommendations',
    getV2ImagesRecommendationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/search',
    getV2ImagesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/search/suggestions',
    getV2ImagesSearchSuggestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/images/search/suggestions',
    postV2ImagesSearchSuggestionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/updated',
    getV2ImagesUpdatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/:id',
    getV2ImagesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/images/:id/similar',
    getV2ImagesIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/oauth/access_token',
    postV2OauthAccessTokenHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/oauth/authorize',
    getV2OauthAuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sfx',
    getV2SfxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sfx/licenses',
    getV2SfxLicensesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/sfx/licenses',
    postV2SfxLicensesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/sfx/licenses/:id/downloads',
    postV2SfxLicensesIdDownloadsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sfx/search',
    getV2SfxSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sfx/:id',
    getV2SfxIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/test',
    getV2TestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/test/validate',
    getV2TestValidateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user',
    getV2UserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/access_token',
    getV2UserAccessTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/user/subscriptions',
    getV2UserSubscriptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos',
    getV2VideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/categories',
    getV2VideosCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/collections',
    getV2VideosCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/videos/collections',
    postV2VideosCollectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/collections/featured',
    getV2VideosCollectionsFeaturedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/collections/featured/:id',
    getV2VideosCollectionsFeaturedIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/collections/featured/:id/items',
    getV2VideosCollectionsFeaturedIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/collections/:id',
    getV2VideosCollectionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/videos/collections/:id',
    postV2VideosCollectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/videos/collections/:id',
    deleteV2VideosCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/collections/:id/items',
    getV2VideosCollectionsIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/videos/collections/:id/items',
    postV2VideosCollectionsIdItemsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/videos/collections/:id/items',
    deleteV2VideosCollectionsIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/licenses',
    getV2VideosLicensesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/videos/licenses',
    postV2VideosLicensesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/videos/licenses/:id/downloads',
    postV2VideosLicensesIdDownloadsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/search',
    getV2VideosSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/search/suggestions',
    getV2VideosSearchSuggestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/updated',
    getV2VideosUpdatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/:id',
    getV2VideosIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/videos/:id/similar',
    getV2VideosIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
