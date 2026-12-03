import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MediaLibraryAssetCreateEntrySchema,
  MediaLibraryAssetSchema,
  MediaLibraryAssetTypeSchema,
  MediaLibraryAssetUpdateEntrySchema,
  MediaLibraryAssetsCreateResultSchema,
  MediaLibraryAssetsDeleteResultSchema,
  MediaLibraryAssetsListResponseSchema,
  MediaLibraryAssetsUpdateResultSchema,
  MediaLibrarySortOrderSchema,
  PinterestLibISO8601DateFormatSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

const t = initTRPC.create()

export const mediaLibraryRouter = t.router({
  getMediaLibraryBusinessesBusinessIdAssets: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'names?': 'string[]',
        'asset_ids?': type(PinterestLibIntegerFormatTypeSchema).array(),
        'asset_types?': type(MediaLibraryAssetTypeSchema).array(),
        'has_been_promoted?': 'boolean',
        'from_date?': PinterestLibISO8601DateFormatSchema,
        'to_date?': PinterestLibISO8601DateFormatSchema,
        'tags?': 'string[]',
        'sort_order?': MediaLibrarySortOrderSchema,
        'page_size?': 'number.integer >= 1 & number.integer <= 250',
        'pagination_token?': 'string',
      }),
    )
    .output(MediaLibraryAssetsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaLibraryBusinessesBusinessIdAssets: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        assets: type(type(MediaLibraryAssetCreateEntrySchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('Assets to create'),
      }),
    )
    .output(MediaLibraryAssetsCreateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaLibraryBusinessesBusinessIdAssets: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_ids: type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
      }),
    )
    .output(MediaLibraryAssetsDeleteResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaLibraryBusinessesBusinessIdAssets: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        assets: type(type(MediaLibraryAssetUpdateEntrySchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('Assets to update. Each entry is identified by its `asset_id`.'),
      }),
    )
    .output(MediaLibraryAssetsUpdateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaLibraryBusinessesBusinessIdAssetsAssetId: t.procedure
    .input(
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        asset_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    )
    .output(MediaLibraryAssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
