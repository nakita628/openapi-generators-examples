import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        names: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        asset_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PinterestLibIntegerFormatTypeSchema),
          ),
        ),
        asset_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MediaLibraryAssetTypeSchema),
          ),
        ),
        has_been_promoted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        from_date: v.optional(PinterestLibISO8601DateFormatSchema),
        to_date: v.optional(PinterestLibISO8601DateFormatSchema),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort_order: v.optional(MediaLibrarySortOrderSchema),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        pagination_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media_library/businesses/:business_id/assets',
    sValidator(
      'param',
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    sValidator('json', MediaLibraryAssetsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media_library/businesses/:business_id/assets',
    sValidator(
      'param',
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        asset_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media_library/businesses/:business_id/assets',
    sValidator(
      'param',
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    sValidator('json', MediaLibraryAssetsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media_library/businesses/:business_id/assets/:asset_id',
    sValidator(
      'param',
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
