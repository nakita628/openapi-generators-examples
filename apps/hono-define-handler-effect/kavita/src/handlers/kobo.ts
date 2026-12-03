import { Hono } from 'hono'
import {
  getKoboApiKeyV1InitializationHandler,
  getKoboApiKeyV1LibrarySyncHandler,
  getKoboApiKeyV1LibraryBookIdMetadataHandler,
  getKoboApiKeyV1LibraryBookIdStateHandler,
  putKoboApiKeyV1LibraryBookIdStateHandler,
  getKoboApiKeyV1LibraryBookIdFileEpubHandler,
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightIsGreyScaleImageJpgHandler,
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightQualityIsGreyScaleImageJpgHandler,
  postKoboApiKeyV1LibraryBookIdHandler,
  deleteKoboApiKeyV1LibraryBookIdHandler,
  getKoboApiKeyV1ProductsBookIdReviewsHandler,
  putKoboApiKeyV1ProductsBookIdReviewsHandler,
  getKoboApiKeyV1ProductsBookIdRecommendationsHandler,
  getKoboApiKeyV1ProductsBooksBookIdHandler,
  getKoboApiKeyV1ProductsBookIdNextreadHandler,
  getKoboApiKeyV1ProductsBooksSeriesBookIdHandler,
  getKoboApiKeyV1ProductsBookIdsPricesHandler,
  getKoboApiKeyV1UserReviewsHandler,
  getKoboApiKeyV1UserWishlistHandler,
  getKoboApiKeyV1AnalyticsGettestsHandler,
  postKoboApiKeyV1AnalyticsGettestsHandler,
} from '../routes'

export const koboHandler = new Hono()
  .get(
    '/Kobo/:apiKey/v1/initialization',
    getKoboApiKeyV1InitializationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/library/sync',
    getKoboApiKeyV1LibrarySyncHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/metadata',
    getKoboApiKeyV1LibraryBookIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    getKoboApiKeyV1LibraryBookIdStateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    putKoboApiKeyV1LibraryBookIdStateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/file/epub',
    getKoboApiKeyV1LibraryBookIdFileEpubHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:isGreyScale/image.jpg',
    getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightIsGreyScaleImageJpgHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:quality/:isGreyScale/image.jpg',
    getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightQualityIsGreyScaleImageJpgHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/Kobo/:apiKey/v1/library/:bookId',
    postKoboApiKeyV1LibraryBookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Kobo/:apiKey/v1/library/:bookId',
    deleteKoboApiKeyV1LibraryBookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    getKoboApiKeyV1ProductsBookIdReviewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    putKoboApiKeyV1ProductsBookIdReviewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/recommendations',
    getKoboApiKeyV1ProductsBookIdRecommendationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/:bookId',
    getKoboApiKeyV1ProductsBooksBookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/nextread',
    getKoboApiKeyV1ProductsBookIdNextreadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/series/:bookId',
    getKoboApiKeyV1ProductsBooksSeriesBookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookIds/prices',
    getKoboApiKeyV1ProductsBookIdsPricesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/user/reviews',
    getKoboApiKeyV1UserReviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/user/wishlist',
    getKoboApiKeyV1UserWishlistHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Kobo/:apiKey/v1/analytics/gettests',
    getKoboApiKeyV1AnalyticsGettestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Kobo/:apiKey/v1/analytics/gettests',
    postKoboApiKeyV1AnalyticsGettestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
