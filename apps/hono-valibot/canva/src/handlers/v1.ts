import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  GetDesignAnalyticsPageViewsRequestSchema,
  CreateUrlAssetUploadJobRequestSchema,
  UpdateAssetRequestSchema,
  CreateDesignAutofillJobRequestSchema,
  DatasetFilterSchema,
  PublishBrandTemplateRequestSchema,
  CreateCommentRequestSchema,
  CreateReplyV2RequestSchema,
  CreateThreadRequestSchema,
  SortByTypeSchema,
  OwnershipTypeSchema,
  CreateDesignRequestSchema,
  CreatePrintPartnerDesignRequestSchema,
  CreateDesignGenerationJobRequestV2Schema,
  CreateUrlImportJobRequestSchema,
  CreateImageToDesignImportJobRequestSchema,
  CreateDesignExportJobRequestSchema,
  CreatePrintPartnerDesignExportJobRequestSchema,
  FolderItemSortBySchema,
  FolderItemTypeSchema,
  FolderItemPinStatusSchema,
  CreateFolderRequestSchema,
  UpdateFolderRequestSchema,
  MoveFolderItemRequestSchema,
  CreateImageGenerationJobRequestSchema,
  CreateImageTransformationJobRequestSchema,
  CreateDesignMergeJobRequestSchema,
  ExchangeAccessTokenRequestSchema,
  IntrospectTokenRequestSchema,
  RevokeTokensRequestSchema,
  CreateDesignResizeJobRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/designs/:designId/analytics',
    sValidator(
      'param',
      v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/viewers',
    sValidator(
      'param',
      v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        link_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
            v.metadata({ examples: ['hddb98a3716'] }),
          ),
        ),
        first_viewed_after: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1745452800] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ examples: [50], default: 50 }),
        ),
        continuation: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/views-over-time',
    sValidator(
      'param',
      v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1745452800] }),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1748044800] }),
          ),
        ),
        timezone: v.pipe(v.optional(v.string(), '+00:00'), v.metadata({ examples: ['600'] })),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ examples: [50], default: 50 }),
        ),
        continuation: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/analytics/page-views',
    sValidator(
      'param',
      v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    sValidator('json', GetDesignAnalyticsPageViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/links',
    sValidator(
      'param',
      v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ examples: [50], default: 50 }),
        ),
        continuation: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:appId/jwks',
    sValidator('param', v.object({ appId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/:assetId',
    sValidator(
      'param',
      v.object({ assetId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/assets/:assetId',
    sValidator(
      'param',
      v.object({ assetId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/assets/:assetId',
    sValidator(
      'param',
      v.object({ assetId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    sValidator('json', UpdateAssetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/asset-uploads', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asset-uploads/:jobId',
    sValidator('param', v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/url-asset-uploads',
    sValidator('json', CreateUrlAssetUploadJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/url-asset-uploads/:jobId',
    sValidator('param', v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/autofills', sValidator('json', CreateDesignAutofillJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/autofills/:jobId',
    sValidator('param', v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.string()),
        continuation: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        ownership: v.optional(OwnershipTypeSchema),
        sort_by: v.optional(SortByTypeSchema),
        dataset: v.optional(DatasetFilterSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/brand-templates', sValidator('json', PublishBrandTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/brand-templates/:brandTemplateId',
    sValidator(
      'param',
      v.object({ brandTemplateId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates/:brandTemplateId/dataset',
    sValidator(
      'param',
      v.object({ brandTemplateId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/comments', sValidator('json', CreateCommentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs/:designId/comments/:threadId/replies',
    sValidator(
      'param',
      v.object({
        designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.description('The number of replies to return.'),
          v.metadata({ default: 50 }),
        ),
        continuation: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments/:threadId/replies',
    sValidator(
      'param',
      v.object({
        designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      }),
    ),
    sValidator('json', CreateReplyV2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId',
    sValidator(
      'param',
      v.object({
        designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId/replies/:replyId',
    sValidator(
      'param',
      v.object({
        designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        threadId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
        replyId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments',
    sValidator(
      'param',
      v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    sValidator('json', CreateThreadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/connect/keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        continuation: v.optional(v.string()),
        ownership: v.optional(OwnershipTypeSchema),
        sort_by: v.optional(SortByTypeSchema),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/designs', sValidator('json', CreateDesignRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs/:designId',
    sValidator(
      'param',
      v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/pages',
    sValidator(
      'param',
      v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(500),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/export-formats',
    sValidator(
      'param',
      v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/dataset',
    sValidator(
      'param',
      v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/print-partner/designs',
    sValidator('json', CreatePrintPartnerDesignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/print-partner/designs/:designId',
    sValidator(
      'param',
      v.object({ designId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        bleed: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 150000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(150000),
            ),
            '3000',
          ),
          v.metadata({ default: 3000 }),
        ),
        min_pages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        max_pages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/generations', sValidator('json', CreateDesignGenerationJobRequestV2Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/generations/:jobId',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
          v.metadata({ examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/imports', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/imports/:jobId',
    sValidator('param', v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/url-imports', sValidator('json', CreateUrlImportJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/url-imports/:jobId',
    sValidator('param', v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-to-design-imports',
    sValidator('json', CreateImageToDesignImportJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-to-design-imports/:jobId',
    sValidator('param', v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/exports', sValidator('json', CreateDesignExportJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/print-partner/exports',
    sValidator('json', CreatePrintPartnerDesignExportJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/exports/:exportId',
    sValidator(
      'param',
      v.object({ exportId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId',
    sValidator(
      'param',
      v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    sValidator(
      'param',
      v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    sValidator(
      'param',
      v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    sValidator('json', UpdateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId/items',
    sValidator(
      'param',
      v.object({ folderId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) }),
    ),
    sValidator(
      'query',
      v.object({
        continuation: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.description('The number of folder items to return.'),
          v.metadata({ default: 50 }),
        ),
        item_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(FolderItemTypeSchema),
          ),
          ['design', 'folder', 'image'],
        ),
        sort_by: v.optional(FolderItemSortBySchema),
        pin_status: v.optional(FolderItemPinStatusSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/folders/move', sValidator('json', MoveFolderItemRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/folders', sValidator('json', CreateFolderRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/image-generations',
    sValidator('json', CreateImageGenerationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-generations/:jobId',
    sValidator('param', v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-transformations',
    sValidator('json', CreateImageTransformationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-transformations/:jobId',
    sValidator('param', v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/merges', sValidator('json', CreateDesignMergeJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/merges/:jobId',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)),
          v.metadata({ examples: ['a7by3wd-abc123'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/oauth/token', sValidator('form', ExchangeAccessTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/oauth/introspect', sValidator('form', IntrospectTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/oauth/revoke', sValidator('form', RevokeTokensRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/oidc/jwks', (c) => { throw new Error('Not implemented') })
  .get('/v1/oidc/userinfo', (c) => { throw new Error('Not implemented') })
  .post('/v1/resizes', sValidator('json', CreateDesignResizeJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/resizes/:jobId',
    sValidator('param', v.object({ jobId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,50}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get('/v1/users/me/capabilities', (c) => { throw new Error('Not implemented') })
  .get('/v1/users/me/profile', (c) => { throw new Error('Not implemented') })
