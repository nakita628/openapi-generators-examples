import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        names: Type.Optional(Type.Array(Type.String())),
        asset_ids: Type.Optional(Type.Array(PinterestLibIntegerFormatTypeSchema)),
        asset_types: Type.Optional(Type.Array(MediaLibraryAssetTypeSchema)),
        has_been_promoted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        from_date: Type.Optional(PinterestLibISO8601DateFormatSchema),
        to_date: Type.Optional(PinterestLibISO8601DateFormatSchema),
        tags: Type.Optional(Type.Array(Type.String())),
        sort_order: Type.Optional(MediaLibrarySortOrderSchema),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media_library/businesses/:business_id/assets',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', MediaLibraryAssetsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media_library/businesses/:business_id/assets',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        asset_ids: Type.Array(PinterestLibIntegerFormatTypeSchema, { minItems: 1, maxItems: 100 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/media_library/businesses/:business_id/assets',
    tbValidator(
      'param',
      Type.Object({ business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }) }),
    ),
    tbValidator('json', MediaLibraryAssetsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media_library/businesses/:business_id/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        business_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
        asset_id: Type.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
