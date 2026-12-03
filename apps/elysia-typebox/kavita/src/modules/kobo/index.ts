import { Elysia, t } from 'elysia'
import { KoboModel } from './model'

export const kobo = new Elysia()
  .get('/Kobo/:apiKey/v1/initialization', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1InitializationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'First request when starting the sync flow. Returns all config for the Kobo to make request. We inject some\nredirect to the Kavita instance\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1Initialization',
    },
  })
  .get('/Kobo/:apiKey/v1/library/sync', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1LibrarySyncParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Returns changes since last sync\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1LibrarySync',
    },
  })
  .get('/Kobo/:apiKey/v1/library/:bookId/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1LibraryByBookIdMetadataParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Metadata for the given book. Called when opening information, and sometimes during sync but not always\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1LibraryByBookIdMetadata',
    },
  })
  .get('/Kobo/:apiKey/v1/library/:bookId/state', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1LibraryByBookIdStateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Gets progress. Called on book open to sync\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1LibraryByBookIdState',
    },
  })
  .put('/Kobo/:apiKey/v1/library/:bookId/state', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.putKoboByApiKeyV1LibraryByBookIdStateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Updates progress. Call on book close and when switching chapters via ToC while connected to the internet.\nOtherwise, during sync\n            \nNot intended for use beyond Kobo devices',
      operationId: 'putKoboByApiKeyV1LibraryByBookIdState',
    },
  })
  .get('/Kobo/:apiKey/v1/library/:bookId/file/epub', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1LibraryByBookIdFileEpubParams,
    query: KoboModel.getKoboByApiKeyV1LibraryByBookIdFileEpubQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary: 'Gets the (k)epub file\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1LibraryByBookIdFileEpub',
    },
  })
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:isGreyScale/image.jpg',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        KoboModel.getKoboByApiKeyV1BooksByThumbnailIdThumbnailByWidthByHeightByIsGreyScaleImageJpgParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Kobo'],
        summary:
          'Gets the cover. Called during sync, and on extra info when missing\n            \nNot intended for use beyond Kobo devices',
        operationId:
          'getKoboByApiKeyV1BooksByThumbnailIdThumbnailByWidthByHeightByIsGreyScaleImage.jpg',
      },
    },
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:isGreyScale/:isGreyScale/image.jpg',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        KoboModel.getKoboByApiKeyV1BooksByThumbnailIdThumbnailByWidthByHeightByIsGreyScaleByIsGreyScaleImageJpgParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Kobo'],
        summary:
          'Gets the cover. Called during sync, and on extra info when missing\n            \nNot intended for use beyond Kobo devices',
        operationId:
          'getKoboByApiKeyV1BooksByThumbnailIdThumbnailByWidthByHeightByIsGreyScaleByIsGreyScaleImage.jpg',
      },
    },
  )
  .post('/Kobo/:apiKey/v1/library/:bookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.postKoboByApiKeyV1LibraryByBookIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Called when clicking on a recommendation. Adds the series to the Kobo sync collection if enabled\nOtherwise No-Op\n            \nNot intended for use beyond Kobo devices',
      operationId: 'postKoboByApiKeyV1LibraryByBookId',
    },
  })
  .delete('/Kobo/:apiKey/v1/library/:bookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.deleteKoboByApiKeyV1LibraryByBookIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Called when a book is deleted from the Kobo. Will no longer be synced to the Kobo. Can be restored in the UI\n            \nNot intended for use beyond Kobo devices',
      operationId: 'deleteKoboByApiKeyV1LibraryByBookId',
    },
  })
  .get('/Kobo/:apiKey/v1/products/:bookIds/reviews', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1ProductsByBookIdsReviewsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Returns reviews for the book. Implemented to reduce upstream bad requests.\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1ProductsByBookIdsReviews',
    },
  })
  .put('/Kobo/:apiKey/v1/products/:bookIds/reviews', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.putKoboByApiKeyV1ProductsByBookIdsReviewsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        "Updates review for a book. Doesn't work 100%. Reviews are a bit weird on Kobo, needs more work\n            \nNot intended for use beyond Kobo devices",
      operationId: 'putKoboByApiKeyV1ProductsByBookIdsReviews',
    },
  })
  .get('/Kobo/:apiKey/v1/products/:bookIds/recommendations', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1ProductsByBookIdsRecommendationsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        "Returns the first books in a series that's recommended to the series the book belongs to\nRequires Kavita+ and Collection Sync\n            \nNot intended for use beyond Kobo devices",
      operationId: 'getKoboByApiKeyV1ProductsByBookIdsRecommendations',
    },
  })
  .get('/Kobo/:apiKey/v1/products/books/:bookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1ProductsBooksByBookIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Book metadata when viewing recommendations\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1ProductsBooksByBookId',
    },
  })
  .get('/Kobo/:apiKey/v1/products/:bookIds/nextread', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1ProductsByBookIdsNextreadParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Implemented to reduce upstream bad requests. Called during sync, and sometimes otherwise\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1ProductsByBookIdsNextread',
    },
  })
  .get('/Kobo/:apiKey/v1/products/books/series/:bookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1ProductsBooksSeriesByBookIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Implemented to reduce upstream bad requests. Called during sync, and sometimes otherwise\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1ProductsBooksSeriesByBookId',
    },
  })
  .get('/Kobo/:apiKey/v1/products/:bookIds/prices', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1ProductsByBookIdsPricesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Implemented to reduce upstream bad requests. Always returns FREE\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1ProductsByBookIdsPrices',
    },
  })
  .get('/Kobo/:apiKey/v1/user/reviews', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1UserReviewsParams,
    query: KoboModel.getKoboByApiKeyV1UserReviewsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary: 'Returns a list of reviews\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1UserReviews',
    },
  })
  .get('/Kobo/:apiKey/v1/user/wishlist', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1UserWishlistParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary:
        'Dummy implementation to reduce failure when forward is off. Returns an empty pagination response\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1UserWishlist',
    },
  })
  .get('/Kobo/:apiKey/v1/analytics/gettests', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.getKoboByApiKeyV1AnalyticsGettestsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary: 'Dummy implementation\n            \nNot intended for use beyond Kobo devices',
      operationId: 'getKoboByApiKeyV1AnalyticsGettests',
    },
  })
  .post('/Kobo/:apiKey/v1/analytics/gettests', ({ params }) => { throw new Error('Not implemented') }, {
    params: KoboModel.postKoboByApiKeyV1AnalyticsGettestsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Kobo'],
      summary: 'Dummy implementation\n            \nNot intended for use beyond Kobo devices',
      operationId: 'postKoboByApiKeyV1AnalyticsGettests',
    },
  })
