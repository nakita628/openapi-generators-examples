import { Elysia, t } from 'elysia'
import {
  CreateMediaLibraryAssetResultSchema,
  MediaLibraryAssetSchema,
  MediaLibraryAssetCreateEntrySchema,
  MediaLibraryAssetErrorCodeSchema,
  MediaLibraryAssetFileExtensionSchema,
  MediaLibraryAssetImageSchema,
  MediaLibraryAssetImageDataSchema,
  MediaLibraryAssetOperationStatusSchema,
  MediaLibraryAssetTypeSchema,
  MediaLibraryAssetUpdateEntrySchema,
  MediaLibraryAssetVideoSchema,
  MediaLibraryAssetVideoDataSchema,
  MediaLibraryAssetsCreateRequestSchema,
  MediaLibraryAssetsCreateResultSchema,
  MediaLibraryAssetsDeleteResultSchema,
  MediaLibraryAssetsListResponseSchema,
  MediaLibraryAssetsUpdateRequestSchema,
  MediaLibraryAssetsUpdateResultSchema,
  MediaLibraryBulkOperationStatusSchema,
  MediaLibraryDeleteAssetFailureSchema,
  MediaLibraryImagePropertiesSchema,
  MediaLibraryImageSizesSchema,
  MediaLibraryUpdateAssetResultSchema,
  MediaLibraryUpdateAssetSummarySchema,
  MediaLibraryVideoFormatSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../../components/schemas'
import { MediaLibraryModel } from './model'

export const mediaLibrary = new Elysia()
  .model({
    CreateMediaLibraryAssetResult: CreateMediaLibraryAssetResultSchema,
    MediaLibraryAsset: MediaLibraryAssetSchema,
    MediaLibraryAssetCreateEntry: MediaLibraryAssetCreateEntrySchema,
    MediaLibraryAssetErrorCode: MediaLibraryAssetErrorCodeSchema,
    MediaLibraryAssetFileExtension: MediaLibraryAssetFileExtensionSchema,
    MediaLibraryAssetImage: MediaLibraryAssetImageSchema,
    MediaLibraryAssetImageData: MediaLibraryAssetImageDataSchema,
    MediaLibraryAssetOperationStatus: MediaLibraryAssetOperationStatusSchema,
    MediaLibraryAssetType: MediaLibraryAssetTypeSchema,
    MediaLibraryAssetUpdateEntry: MediaLibraryAssetUpdateEntrySchema,
    MediaLibraryAssetVideo: MediaLibraryAssetVideoSchema,
    MediaLibraryAssetVideoData: MediaLibraryAssetVideoDataSchema,
    MediaLibraryAssetsCreateRequest: MediaLibraryAssetsCreateRequestSchema,
    MediaLibraryAssetsCreateResult: MediaLibraryAssetsCreateResultSchema,
    MediaLibraryAssetsDeleteResult: MediaLibraryAssetsDeleteResultSchema,
    MediaLibraryAssetsListResponse: MediaLibraryAssetsListResponseSchema,
    MediaLibraryAssetsUpdateRequest: MediaLibraryAssetsUpdateRequestSchema,
    MediaLibraryAssetsUpdateResult: MediaLibraryAssetsUpdateResultSchema,
    MediaLibraryBulkOperationStatus: MediaLibraryBulkOperationStatusSchema,
    MediaLibraryDeleteAssetFailure: MediaLibraryDeleteAssetFailureSchema,
    MediaLibraryImageProperties: MediaLibraryImagePropertiesSchema,
    MediaLibraryImageSizes: MediaLibraryImageSizesSchema,
    MediaLibraryUpdateAssetResult: MediaLibraryUpdateAssetResultSchema,
    MediaLibraryUpdateAssetSummary: MediaLibraryUpdateAssetSummarySchema,
    MediaLibraryVideoFormat: MediaLibraryVideoFormatSchema,
    PinterestLibError: PinterestLibErrorSchema,
    PinterestLibIntegerFormatType: PinterestLibIntegerFormatTypeSchema,
  })
  .get('/media_library/businesses/:business_id/assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MediaLibraryModel.mediaLibraryAssetsListParams,
    query: MediaLibraryModel.mediaLibraryAssetsListQuery,
    response: {
      200: 'MediaLibraryAssetsListResponse',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['media_library'],
      summary: 'Get all assets',
      description:
        'Get media library assets for a business. Assets are reusable image or video\ncreatives at the business level, not Pins. Use this to browse, search, and\nfilter assets from **Media library**.\n\nResults are paginated. The default `page_size` is 25 and the maximum is 250.\nWhen more assets remain, the response includes a `pagination_token`; pass it\nback unchanged to fetch the next page. A request whose filters match nothing\nreturns HTTP 200 with an empty `assets` array, not a 404.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library read access: Admin, Campaign Manager, Analyst, Profile Publisher, or Restricted Owner.',
      operationId: 'media_library_assets/list',
      security: [{ pinterest_oauth2: ['ads:read'] }],
    },
  })
  .post('/media_library/businesses/:business_id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MediaLibraryModel.mediaLibraryAssetsCreateParams,
    body: 'MediaLibraryAssetsCreateRequest',
    response: {
      200: 'MediaLibraryAssetsCreateResult',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['media_library'],
      summary: 'Create asset(s)',
      description:
        'Create one or more media library assets for a business. Assets are reusable\nimage or video creatives at the business level, not Pins. Use them later in\nads without creating a Pin first.\n\nBefore creating a media library asset:\n- [Register the media upload](/docs/api/v5/media-create/).\n- Upload the asset file to the Pinterest Media AWS bucket using the URL and\n  metadata returned to you in the preceding step.\n- [Confirm the upload](/docs/api/v5/media-get/).\n\nGet [detailed steps for uploading assets](/docs/work-with-ads/manage-media-library-assets/).\n\nYou will use the `media_id` returned in the first step to create the media\nlibrary asset in this endpoint.\n\nA request with multiple assets succeeds if at least one asset is created,\neven if the others fail.',
      operationId: 'media_library_assets/create',
      security: [{ pinterest_oauth2: ['ads:write'] }],
    },
  })
  .delete('/media_library/businesses/:business_id/assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MediaLibraryModel.mediaLibraryAssetsDeleteParams,
    query: MediaLibraryModel.mediaLibraryAssetsDeleteQuery,
    response: {
      200: 'MediaLibraryAssetsDeleteResult',
      204: t.Void(),
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['media_library'],
      summary: 'Remove asset(s)',
      description:
        'Delete one or more media library assets for a business. Assets are\nreusable image or video creatives at the business level, not Pins.\nAt most 100 assets per request. Duplicate IDs in the same request are\ncounted once, and an ID that is already deleted counts as a success.\nAfter a successful delete, GET for that `asset_id` returns 404.\n\nPer-asset outcomes are reported in the response body, not in the HTTP\nstatus: an authorized, well-formed request returns 200 even when some\nor all of the requested assets were not deleted. Read `status` for the\noverall outcome and `failures` for the reason each asset was not\ndeleted.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library edit access: Admin, Campaign Manager, or Profile Publisher.',
      operationId: 'media_library_assets/delete',
      security: [{ pinterest_oauth2: ['ads:write'] }],
    },
  })
  .patch('/media_library/businesses/:business_id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MediaLibraryModel.mediaLibraryAssetsUpdateParams,
    body: 'MediaLibraryAssetsUpdateRequest',
    response: {
      200: 'MediaLibraryAssetsUpdateResult',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['media_library'],
      summary: 'Edit asset(s)',
      description:
        'Edit one or more media library assets for a business. Assets are\nreusable image or video creatives at the business level, not Pins. Use\nthis to rename assets and update their tags in **Media library**.\nThis does not replace the image or video file.\n\nThe editable fields are `name` and `tags`. Omitting a field, or sending\nit as `null`, leaves it unchanged. To change tags, send the full\nreplacement list; send an empty list (`[]`) to remove all tags. The name\ncan be changed but not cleared. Each entry must set at least one of\n`name` or `tags`, and at most 100 assets may be edited per request.\n\nPer-asset outcomes are reported in the response body, not in the HTTP\nstatus: an authorized, well-formed request returns 200 even when some or\nall of the requested assets were not updated. Read `status` for the\noverall outcome and `results` for each asset. Entries in `results` are\nreturned in the same order as the request `assets`. A successful entry\ncarries `asset.asset_id`; on failure the `asset` snapshot is omitted, so\nmatch failures to the request by position.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library edit access: Admin, Campaign Manager, or Profile Publisher.',
      operationId: 'media_library_assets/update',
      security: [{ pinterest_oauth2: ['ads:write'] }],
    },
  })
  .get('/media_library/businesses/:business_id/assets/:asset_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaLibraryModel.mediaLibraryAssetsReadParams,
    response: {
      200: 'MediaLibraryAsset',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['media_library'],
      summary: 'Get an asset',
      description:
        'Get a single media library asset for a business. Assets are reusable image\nor video creatives at the business level, not Pins. Use this to retrieve\none asset from **Media library**.\n\nThe asset must belong to the owner business in the path. The response is\nan `IMAGE` or `VIDEO` asset.\n\nAccess requires the token user to be the business owner or to have a\n[Business Access](https://help.pinterest.com/en/business/article/business-manager-overview)\nrole with media library read access: Admin, Campaign Manager, Analyst, Profile Publisher, or Restricted Owner.',
      operationId: 'media_library_assets/read',
      security: [{ pinterest_oauth2: ['ads:read'] }],
    },
  })
