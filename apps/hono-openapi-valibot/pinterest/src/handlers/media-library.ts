import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  MediaLibraryAssetSchema,
  MediaLibraryAssetTypeSchema,
  MediaLibraryAssetsCreateRequestSchema,
  MediaLibraryAssetsCreateResultSchema,
  MediaLibraryAssetsDeleteResultSchema,
  MediaLibraryAssetsListResponseSchema,
  MediaLibraryAssetsUpdateRequestSchema,
  MediaLibraryAssetsUpdateResultSchema,
  MediaLibrarySortOrderSchema,
  PinterestLibErrorSchema,
  PinterestLibISO8601DateFormatSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

export const mediaLibraryHandler = new Hono()
  .get(
    '/media_library/businesses/:business_id/assets',
    describeRoute({
      operationId: 'media_library_assets/list',
      summary: 'Get all assets',
      description:
        'Get media library assets for a business. Assets are reusable image or video\ncreatives at the business level, not Pins. Use this to browse, search, and\nfilter assets from **Media library**.\n\nResults are paginated. The default `page_size` is 25 and the maximum is 250.\nWhen more assets remain, the response includes a `pagination_token`; pass it\nback unchanged to fetch the next page. A request whose filters match nothing\nreturns HTTP 200 with an empty `assets` array, not a 404.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library read access: Admin, Campaign Manager, Analyst, Profile Publisher, or Restricted Owner.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(MediaLibraryAssetsListResponseSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['media_library'],
    }),
    validator(
      'param',
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'media_library_assets/create',
      summary: 'Create asset(s)',
      description:
        'Create one or more media library assets for a business. Assets are reusable\nimage or video creatives at the business level, not Pins. Use them later in\nads without creating a Pin first.\n\nBefore creating a media library asset:\n- [Register the media upload](/docs/api/v5/media-create/).\n- Upload the asset file to the Pinterest Media AWS bucket using the URL and\n  metadata returned to you in the preceding step.\n- [Confirm the upload](/docs/api/v5/media-get/).\n\nGet [detailed steps for uploading assets](/docs/work-with-ads/manage-media-library-assets/).\n\nYou will use the `media_id` returned in the first step to create the media\nlibrary asset in this endpoint.\n\nA request with multiple assets succeeds if at least one asset is created,\neven if the others fail.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(MediaLibraryAssetsCreateResultSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['media_library'],
    }),
    validator(
      'param',
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator('json', MediaLibraryAssetsCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media_library/businesses/:business_id/assets',
    describeRoute({
      operationId: 'media_library_assets/delete',
      summary: 'Remove asset(s)',
      description:
        'Delete one or more media library assets for a business. Assets are\nreusable image or video creatives at the business level, not Pins.\nAt most 100 assets per request. Duplicate IDs in the same request are\ncounted once, and an ID that is already deleted counts as a success.\nAfter a successful delete, GET for that `asset_id` returns 404.\n\nPer-asset outcomes are reported in the response body, not in the HTTP\nstatus: an authorized, well-formed request returns 200 even when some\nor all of the requested assets were not deleted. Read `status` for the\noverall outcome and `failures` for the reason each asset was not\ndeleted.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library edit access: Admin, Campaign Manager, or Profile Publisher.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(MediaLibraryAssetsDeleteResultSchema) },
          },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['media_library'],
    }),
    validator(
      'param',
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'media_library_assets/update',
      summary: 'Edit asset(s)',
      description:
        'Edit one or more media library assets for a business. Assets are\nreusable image or video creatives at the business level, not Pins. Use\nthis to rename assets and update their tags in **Media library**.\nThis does not replace the image or video file.\n\nThe editable fields are `name` and `tags`. Omitting a field, or sending\nit as `null`, leaves it unchanged. To change tags, send the full\nreplacement list; send an empty list (`[]`) to remove all tags. The name\ncan be changed but not cleared. Each entry must set at least one of\n`name` or `tags`, and at most 100 assets may be edited per request.\n\nPer-asset outcomes are reported in the response body, not in the HTTP\nstatus: an authorized, well-formed request returns 200 even when some or\nall of the requested assets were not updated. Read `status` for the\noverall outcome and `results` for each asset. Entries in `results` are\nreturned in the same order as the request `assets`. A successful entry\ncarries `asset.asset_id`; on failure the `asset` snapshot is omitted, so\nmatch failures to the request by position.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library edit access: Admin, Campaign Manager, or Profile Publisher.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(MediaLibraryAssetsUpdateResultSchema) },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write'] }],
      tags: ['media_library'],
    }),
    validator(
      'param',
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    validator('json', MediaLibraryAssetsUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media_library/businesses/:business_id/assets/:asset_id',
    describeRoute({
      operationId: 'media_library_assets/read',
      summary: 'Get an asset',
      description:
        'Get a single media library asset for a business. Assets are reusable image\nor video creatives at the business level, not Pins. Use this to retrieve\none asset from **Media library**.\n\nThe asset must belong to the owner business in the path. The response is\nan `IMAGE` or `VIDEO` asset.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library read access: Admin, Campaign Manager, Analyst, Profile Publisher, or Restricted Owner.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(MediaLibraryAssetSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read'] }],
      tags: ['media_library'],
    }),
    validator(
      'param',
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
