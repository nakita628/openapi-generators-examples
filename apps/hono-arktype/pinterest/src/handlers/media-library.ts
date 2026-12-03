import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'names?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'asset_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PinterestLibIntegerFormatTypeSchema).array(),
        ),
        'asset_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaLibraryAssetTypeSchema).array(),
        ),
        'has_been_promoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from_date?': PinterestLibISO8601DateFormatSchema,
        'to_date?': PinterestLibISO8601DateFormatSchema,
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort_order?': MediaLibrarySortOrderSchema,
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'pagination_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media_library/businesses/:business_id/assets',
    sValidator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    sValidator('json', MediaLibraryAssetsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media_library/businesses/:business_id/assets',
    sValidator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        asset_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PinterestLibIntegerFormatTypeSchema).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media_library/businesses/:business_id/assets',
    sValidator(
      'param',
      type({
        business_id: type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      }),
    ),
    sValidator('json', MediaLibraryAssetsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media_library/businesses/:business_id/assets/:asset_id',
    sValidator(
      'param',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
