import { t, type UnwrapSchema } from 'elysia'
import {
  AssetUploadMetadataSchema,
  DesignImportMetadataSchema,
  ExchangeAuthCodeRequestSchema,
  ExchangeClientCredentialsRequestSchema,
  ExchangeRefreshTokenRequestSchema,
} from '../../components/schemas'

export const V1Model = {
  getDesignAnalyticsParams: t.Object({ designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  getDesignAnalyticsViewersParams: t.Object({
    designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  getDesignAnalyticsViewersQuery: t.Object({
    link_id: t.Optional(t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$', example: 'hddb98a3716' })),
    first_viewed_after: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1745452800 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, example: 50, default: 50 }),
    ),
    continuation: t.Optional(
      t.String({
        example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      }),
    ),
  }),
  getDesignAnalyticsViewsOverTimeParams: t.Object({
    designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  getDesignAnalyticsViewsOverTimeQuery: t.Object({
    start_time: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1745452800 }),
    ),
    end_time: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1748044800 }),
    ),
    timezone: t.Optional(t.String({ example: '600', default: '+00:00' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, example: 50, default: 50 }),
    ),
    continuation: t.Optional(
      t.String({
        example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      }),
    ),
  }),
  getDesignAnalyticsPageViewsParams: t.Object({
    designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  getDesignAnalyticsLinksParams: t.Object({
    designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  getDesignAnalyticsLinksQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, example: 50, default: 50 }),
    ),
    continuation: t.Optional(
      t.String({
        example: 'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
      }),
    ),
  }),
  getAppJwksParams: t.Object({ appId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  getAssetParams: t.Object({ assetId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  deleteAssetParams: t.Object({ assetId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  updateAssetParams: t.Object({ assetId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  CreateAssetUploadJobHeaders: t.Object({ 'asset-upload-metadata': AssetUploadMetadataSchema }),
  CreateAssetUploadJobBody: t.Uint8Array(),
  GetAssetUploadJobParams: t.Object({ jobId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  getUrlAssetUploadJobParams: t.Object({ jobId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  getDesignAutofillJobParams: t.Object({ jobId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  listBrandTemplatesQuery: t.Object({
    query: t.Optional(t.String()),
    continuation: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    ownership: t.Optional(t.UnionEnum(['any', 'owned', 'shared'], { default: 'any' })),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'relevance',
          'modified_descending',
          'modified_ascending',
          'title_descending',
          'title_ascending',
        ],
        { default: 'relevance' },
      ),
    ),
    dataset: t.Optional(t.UnionEnum(['any', 'non_empty'], { default: 'any' })),
  }),
  getBrandTemplateParams: t.Object({
    brandTemplateId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  getBrandTemplateDatasetParams: t.Object({
    brandTemplateId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  listRepliesParams: t.Object({
    designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
    threadId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  listRepliesQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 100,
        description: 'The number of replies to return.',
        default: 50,
      }),
    ),
    continuation: t.Optional(t.String()),
  }),
  createReplyParams: t.Object({
    designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
    threadId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  getThreadParams: t.Object({
    designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
    threadId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  getReplyParams: t.Object({
    designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
    threadId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
    replyId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  createThreadParams: t.Object({ designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  listDesignsQuery: t.Object({
    query: t.Optional(t.String({ maxLength: 255 })),
    continuation: t.Optional(t.String()),
    ownership: t.Optional(t.UnionEnum(['any', 'owned', 'shared'], { default: 'any' })),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'relevance',
          'modified_descending',
          'modified_ascending',
          'title_descending',
          'title_ascending',
        ],
        { default: 'relevance' },
      ),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
  }),
  getDesignParams: t.Object({ designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  getDesignPagesParams: t.Object({ designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  getDesignPagesQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 500, default: 1 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 200, default: 50 })),
  }),
  getDesignExportFormatsParams: t.Object({
    designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  getDesignDatasetParams: t.Object({ designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  getPrintPartnerDesignParams: t.Object({
    designId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  getPrintPartnerDesignQuery: t.Object({
    bleed: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 150000, default: 3000 })),
    min_pages: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 500 })),
    max_pages: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 500 })),
  }),
  getDesignGenerationJobV2Params: t.Object({
    jobId: t.String({
      pattern: '^[a-zA-Z0-9_-]{1,50}$',
      example: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
    }),
  }),
  createDesignImportJobHeaders: t.Object({ 'import-metadata': DesignImportMetadataSchema }),
  createDesignImportJobBody: t.Uint8Array(),
  getDesignImportJobParams: t.Object({ jobId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  getUrlImportJobParams: t.Object({ jobId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  getImageToDesignImportJobParams: t.Object({
    jobId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  getDesignExportJobParams: t.Object({ exportId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  getFolderParams: t.Object({ folderId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  deleteFolderParams: t.Object({ folderId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  updateFolderParams: t.Object({ folderId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  listFolderItemsParams: t.Object({ folderId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  listFolderItemsQuery: t.Object({
    continuation: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 100,
        description: 'The number of folder items to return.',
        default: 50,
      }),
    ),
    item_types: t.Optional(
      t.Array(
        t.UnionEnum(['design', 'folder', 'image', 'brand_template'], { default: undefined }),
        { default: ['design', 'folder', 'image'] },
      ),
    ),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'created_ascending',
          'created_descending',
          'modified_ascending',
          'modified_descending',
          'title_ascending',
          'title_descending',
        ],
        { default: 'modified_descending' },
      ),
    ),
    pin_status: t.Optional(
      t.UnionEnum(['any', 'pinned'], {
        description: 'Filter folder items by their pinned status.',
        default: 'any',
      }),
    ),
  }),
  getImageGenerationJobParams: t.Object({ jobId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
  getImageTransformationJobParams: t.Object({
    jobId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
  }),
  getDesignMergeJobParams: t.Object({
    jobId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$', example: 'a7by3wd-abc123' }),
  }),
  exchangeAccessTokenBody: t.Union([
    ExchangeAuthCodeRequestSchema,
    ExchangeRefreshTokenRequestSchema,
    ExchangeClientCredentialsRequestSchema,
  ]),
  introspectTokenBody: t.Object({
    token: t.String({
      example:
        'JagALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
      description: 'The token to introspect.',
    }),
    client_id: t.Optional(
      t.String({
        example: 'OC-FAB12-AbCdEf',
        description:
          "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      }),
    ),
    client_secret: t.Optional(
      t.String({
        example: 'cnvcaAbcdefg12345_hijklm6789',
        description:
          "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
      }),
    ),
  }),
  revokeTokensBody: t.Object(
    {
      token: t.String({
        example:
          'agALLazU0i2ld9WW4zTO4kaG0lkvP8Y5sSO206ZwxNF4E1y3xKJKF7TzN17BXTfaNOeY0P88AeRCE6cRF7SJzvf3Sx97rA80sGHtFplFo',
        description: 'The token to revoke.',
      }),
      client_id: t.Optional(
        t.String({
          example: 'OC-FAB12-AbCdEf',
          description:
            "Your app's unique ID, for authenticating the request.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        }),
      ),
      client_secret: t.Optional(
        t.String({
          example: 'cnvcaAbcdefg12345_hijklm6789',
          description:
            "Your app's client secret, for authenticating the request. Begins with `cnvca`.\n\nNOTE: We recommend that you use basic access authentication instead of specifying `client_id` and `client_secret` as body parameters.\n",
        }),
      ),
    },
    { description: 'Supply an access token or refresh token to have its lineage revoked.' },
  ),
  getDesignResizeJobParams: t.Object({ jobId: t.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
