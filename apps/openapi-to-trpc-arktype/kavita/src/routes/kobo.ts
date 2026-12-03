import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const KoboRouter = t.router({
  getKoboApiKeyV1Initialization: t.procedure.input(type({ apiKey: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKoboApiKeyV1LibrarySync: t.procedure.input(type({ apiKey: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKoboApiKeyV1LibraryBookIdMetadata: t.procedure
    .input(type({ bookId: 'string', apiKey: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1LibraryBookIdState: t.procedure
    .input(type({ bookId: 'string', apiKey: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKoboApiKeyV1LibraryBookIdState: t.procedure
    .input(type({ bookId: 'string', apiKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1LibraryBookIdFileEpub: t.procedure
    .input(
      type({
        bookId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'convert?': 'boolean',
        apiKey: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightIsGreyScaleImageJpg: t.procedure
    .input(
      type({
        thumbnailId: 'string',
        width: 'string',
        height: 'string',
        isGreyScale: 'boolean',
        apiKey: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightQualityIsGreyScaleImageJpg: t.procedure
    .input(
      type({
        thumbnailId: 'string',
        width: 'string',
        height: 'string',
        quality: 'string',
        isGreyScale: 'boolean',
        apiKey: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKoboApiKeyV1LibraryBookId: t.procedure
    .input(type({ bookId: 'string', apiKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKoboApiKeyV1LibraryBookId: t.procedure
    .input(type({ bookId: 'string', apiKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdReviews: t.procedure
    .input(type({ bookId: 'string', apiKey: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKoboApiKeyV1ProductsBookIdReviews: t.procedure
    .input(type({ bookId: 'string', apiKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdRecommendations: t.procedure
    .input(type({ bookId: 'string', apiKey: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBooksBookId: t.procedure
    .input(type({ bookId: 'string', apiKey: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdNextread: t.procedure
    .input(type({ bookId: 'string', apiKey: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBooksSeriesBookId: t.procedure
    .input(type({ bookId: 'string', apiKey: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdsPrices: t.procedure
    .input(type({ bookIds: 'string', apiKey: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1UserReviews: t.procedure
    .input(type({ 'ProductIds?': 'string[]', apiKey: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1UserWishlist: t.procedure.input(type({ apiKey: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKoboApiKeyV1AnalyticsGettests: t.procedure.input(type({ apiKey: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postKoboApiKeyV1AnalyticsGettests: t.procedure.input(type({ apiKey: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
