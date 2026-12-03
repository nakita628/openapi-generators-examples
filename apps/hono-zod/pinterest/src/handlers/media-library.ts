import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  MediaLibraryAssetTypeSchema,
  MediaLibraryAssetsCreateRequestSchema,
  MediaLibraryAssetsUpdateRequestSchema,
  MediaLibrarySortOrderSchema,
  PinterestLibISO8601DateFormatSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

export const mediaLibraryHandler = new Hono()
  .get(
    '/media_library/businesses/:business_id/assets',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator(
      'query',
      z.object({
        names: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        asset_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PinterestLibIntegerFormatTypeSchema),
          )
          .exactOptional(),
        asset_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaLibraryAssetTypeSchema),
          )
          .exactOptional(),
        has_been_promoted: z.stringbool().exactOptional(),
        from_date: PinterestLibISO8601DateFormatSchema.exactOptional(),
        to_date: PinterestLibISO8601DateFormatSchema.exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort_order: MediaLibrarySortOrderSchema.exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(25)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media_library/businesses/:business_id/assets',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', MediaLibraryAssetsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media_library/businesses/:business_id/assets',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator(
      'query',
      z.object({
        asset_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media_library/businesses/:business_id/assets',
    sValidator('param', z.object({ business_id: z.string().regex(/^\d+$/).min(1).max(20) })),
    sValidator('json', MediaLibraryAssetsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media_library/businesses/:business_id/assets/:asset_id',
    sValidator(
      'param',
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
