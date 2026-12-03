import { t, type UnwrapSchema } from 'elysia'

export const KoboModel = {
  getKoboByApiKeyV1InitializationParams: t.Object({ apiKey: t.String() }),
  getKoboByApiKeyV1LibrarySyncParams: t.Object({ apiKey: t.String() }),
  getKoboByApiKeyV1LibraryByBookIdMetadataParams: t.Object({
    bookId: t.String(),
    apiKey: t.String(),
  }),
  getKoboByApiKeyV1LibraryByBookIdStateParams: t.Object({ bookId: t.String(), apiKey: t.String() }),
  putKoboByApiKeyV1LibraryByBookIdStateParams: t.Object({ bookId: t.String(), apiKey: t.String() }),
  getKoboByApiKeyV1LibraryByBookIdFileEpubParams: t.Object({
    bookId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    apiKey: t.String(),
  }),
  getKoboByApiKeyV1LibraryByBookIdFileEpubQuery: t.Object({
    convert: t.Optional(t.Boolean({ default: true })),
  }),
  getKoboByApiKeyV1BooksByThumbnailIdThumbnailByWidthByHeightByIsGreyScaleImageJpgParams: t.Object({
    thumbnailId: t.String(),
    width: t.String(),
    height: t.String(),
    isGreyScale: t.Boolean({ default: false }),
    apiKey: t.String(),
  }),
  getKoboByApiKeyV1BooksByThumbnailIdThumbnailByWidthByHeightByIsGreyScaleByIsGreyScaleImageJpgParams:
    t.Object({
      thumbnailId: t.String(),
      width: t.String(),
      height: t.String(),
      isGreyScale: t.Boolean({ default: false }),
      apiKey: t.String(),
    }),
  postKoboByApiKeyV1LibraryByBookIdParams: t.Object({ bookId: t.String(), apiKey: t.String() }),
  deleteKoboByApiKeyV1LibraryByBookIdParams: t.Object({ bookId: t.String(), apiKey: t.String() }),
  getKoboByApiKeyV1ProductsByBookIdsReviewsParams: t.Object({
    bookIds: t.String(),
    apiKey: t.String(),
  }),
  putKoboByApiKeyV1ProductsByBookIdsReviewsParams: t.Object({
    bookIds: t.String(),
    apiKey: t.String(),
  }),
  getKoboByApiKeyV1ProductsByBookIdsRecommendationsParams: t.Object({
    bookIds: t.String(),
    apiKey: t.String(),
  }),
  getKoboByApiKeyV1ProductsBooksByBookIdParams: t.Object({
    bookId: t.String(),
    apiKey: t.String(),
  }),
  getKoboByApiKeyV1ProductsByBookIdsNextreadParams: t.Object({
    bookIds: t.String(),
    apiKey: t.String(),
  }),
  getKoboByApiKeyV1ProductsBooksSeriesByBookIdParams: t.Object({
    bookId: t.String(),
    apiKey: t.String(),
  }),
  getKoboByApiKeyV1ProductsByBookIdsPricesParams: t.Object({
    bookIds: t.String(),
    apiKey: t.String(),
  }),
  getKoboByApiKeyV1UserReviewsParams: t.Object({ apiKey: t.String() }),
  getKoboByApiKeyV1UserReviewsQuery: t.Object({ ProductIds: t.Optional(t.Array(t.String())) }),
  getKoboByApiKeyV1UserWishlistParams: t.Object({ apiKey: t.String() }),
  getKoboByApiKeyV1AnalyticsGettestsParams: t.Object({ apiKey: t.String() }),
  postKoboByApiKeyV1AnalyticsGettestsParams: t.Object({ apiKey: t.String() }),
} as const

export type KoboModel = { [k in keyof typeof KoboModel]: UnwrapSchema<(typeof KoboModel)[k]> }
