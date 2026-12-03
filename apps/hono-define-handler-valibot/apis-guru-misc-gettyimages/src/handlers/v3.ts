import { Hono } from 'hono'
import {
  getV3AffiliatesSearchImagesHandler,
  getV3AffiliatesSearchVideosHandler,
  getV3ArtistsImagesHandler,
  getV3ArtistsVideosHandler,
  putV3AssetChangesChangeSetsHandler,
  deleteV3AssetChangesChangeSetsChangeSetIdHandler,
  getV3AssetChangesChannelsHandler,
  postV3AssetLicensingAssetIdHandler,
  getV3AssetManagementAssetsSendEventsHandler,
  getV3BoardsHandler,
  postV3BoardsHandler,
  getV3BoardsBoardIdHandler,
  putV3BoardsBoardIdHandler,
  deleteV3BoardsBoardIdHandler,
  putV3BoardsBoardIdAssetsHandler,
  deleteV3BoardsBoardIdAssetsHandler,
  putV3BoardsBoardIdAssetsAssetIdHandler,
  deleteV3BoardsBoardIdAssetsAssetIdHandler,
  getV3BoardsBoardIdCommentsHandler,
  postV3BoardsBoardIdCommentsHandler,
  deleteV3BoardsBoardIdCommentsCommentIdHandler,
  getV3CollectionsHandler,
  getV3CountriesHandler,
  getV3CustomersCurrentHandler,
  getV3DownloadsHandler,
  postV3DownloadsImagesIdHandler,
  postV3DownloadsVideosIdHandler,
  getV3EventsHandler,
  getV3EventsIdHandler,
  getV3ImagesHandler,
  getV3ImagesIdHandler,
  getV3ImagesIdDownloadhistoryHandler,
  getV3ImagesIdSameSeriesHandler,
  getV3ImagesIdSimilarHandler,
  getV3OrdersIdHandler,
  getV3ProductsHandler,
  getV3PurchasedAssetsHandler,
  putV3SearchByImageUploadsFileNameHandler,
  getV3SearchEventsHandler,
  getV3SearchImagesHandler,
  getV3SearchImagesCreativeHandler,
  getV3SearchImagesCreativeByImageHandler,
  getV3SearchImagesEditorialHandler,
  getV3SearchVideosCreativeHandler,
  getV3SearchVideosCreativeByImageHandler,
  getV3SearchVideosEditorialHandler,
  putV3UsageBatchesIdHandler,
  getV3VideosHandler,
  getV3VideosIdHandler,
  getV3VideosIdDownloadhistoryHandler,
  getV3VideosIdSameSeriesHandler,
  getV3VideosIdSimilarHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/affiliates/search/images',
    getV3AffiliatesSearchImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/affiliates/search/videos',
    getV3AffiliatesSearchVideosHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/artists/images',
    getV3ArtistsImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/artists/videos',
    getV3ArtistsVideosHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/asset-changes/change-sets',
    putV3AssetChangesChangeSetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/asset-changes/change-sets/:change-set-id',
    deleteV3AssetChangesChangeSetsChangeSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/asset-changes/channels',
    getV3AssetChangesChannelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/asset-licensing/:assetId',
    postV3AssetLicensingAssetIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/asset-management/assets/send-events',
    getV3AssetManagementAssetsSendEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/boards',
    getV3BoardsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/boards',
    postV3BoardsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/boards/:board_id',
    getV3BoardsBoardIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/boards/:board_id',
    putV3BoardsBoardIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/boards/:board_id',
    deleteV3BoardsBoardIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/boards/:board_id/assets',
    putV3BoardsBoardIdAssetsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/boards/:board_id/assets',
    deleteV3BoardsBoardIdAssetsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/boards/:board_id/assets/:asset_id',
    putV3BoardsBoardIdAssetsAssetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/boards/:board_id/assets/:asset_id',
    deleteV3BoardsBoardIdAssetsAssetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/boards/:board_id/comments',
    getV3BoardsBoardIdCommentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/boards/:board_id/comments',
    postV3BoardsBoardIdCommentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/boards/:board_id/comments/:comment_id',
    deleteV3BoardsBoardIdCommentsCommentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/collections',
    getV3CollectionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/countries',
    getV3CountriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/customers/current',
    getV3CustomersCurrentHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/downloads',
    getV3DownloadsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/downloads/images/:id',
    postV3DownloadsImagesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/downloads/videos/:id',
    postV3DownloadsVideosIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/events',
    getV3EventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/events/:id',
    getV3EventsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/images',
    getV3ImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/images/:id',
    getV3ImagesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/images/:id/downloadhistory',
    getV3ImagesIdDownloadhistoryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/images/:id/same-series',
    getV3ImagesIdSameSeriesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/images/:id/similar',
    getV3ImagesIdSimilarHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/orders/:id',
    getV3OrdersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/products',
    getV3ProductsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/purchased-assets',
    getV3PurchasedAssetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/search/by-image/uploads/:file-name',
    putV3SearchByImageUploadsFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/search/events',
    getV3SearchEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/search/images',
    getV3SearchImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/search/images/creative',
    getV3SearchImagesCreativeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/search/images/creative/by-image',
    getV3SearchImagesCreativeByImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/search/images/editorial',
    getV3SearchImagesEditorialHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/search/videos/creative',
    getV3SearchVideosCreativeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/search/videos/creative/by-image',
    getV3SearchVideosCreativeByImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/search/videos/editorial',
    getV3SearchVideosEditorialHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v3/usage-batches/:id',
    putV3UsageBatchesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/videos',
    getV3VideosHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/videos/:id',
    getV3VideosIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/videos/:id/downloadhistory',
    getV3VideosIdDownloadhistoryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/videos/:id/same-series',
    getV3VideosIdSameSeriesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/videos/:id/similar',
    getV3VideosIdSimilarHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
