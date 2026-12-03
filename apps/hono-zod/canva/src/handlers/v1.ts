import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  ExchangeAuthCodeRequestSchema,
  ExchangeRefreshTokenRequestSchema,
  ExchangeClientCredentialsRequestSchema,
  IntrospectTokenRequestSchema,
  RevokeTokensRequestSchema,
  CreateDesignResizeJobRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/designs/:designId/analytics',
    sValidator('param', z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/viewers',
    sValidator('param', z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      z.object({
        link_id: z
          .string()
          .regex(/^[a-zA-Z0-9_-]{1,50}$/)
          .meta({ examples: ['hddb98a3716'] })
          .exactOptional(),
        first_viewed_after: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1745452800] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .meta({ examples: [50] })
          .exactOptional(),
        continuation: z
          .string()
          .meta({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/views-over-time',
    sValidator('param', z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      z.object({
        start_time: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1745452800] })
          .exactOptional(),
        end_time: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1748044800] })
          .exactOptional(),
        timezone: z
          .string()
          .default('+00:00')
          .meta({ examples: ['600'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .meta({ examples: [50] })
          .exactOptional(),
        continuation: z
          .string()
          .meta({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/analytics/page-views',
    sValidator('param', z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator('json', GetDesignAnalyticsPageViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/links',
    sValidator('param', z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .meta({ examples: [50] })
          .exactOptional(),
        continuation: z
          .string()
          .meta({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:appId/jwks',
    sValidator('param', z.object({ appId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/:assetId',
    sValidator('param', z.object({ assetId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/assets/:assetId',
    sValidator('param', z.object({ assetId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/assets/:assetId',
    sValidator('param', z.object({ assetId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator('json', UpdateAssetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/asset-uploads', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asset-uploads/:jobId',
    sValidator('param', z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/url-asset-uploads',
    sValidator('json', CreateUrlAssetUploadJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/url-asset-uploads/:jobId',
    sValidator('param', z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/autofills', sValidator('json', CreateDesignAutofillJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/autofills/:jobId',
    sValidator('param', z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        continuation: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        ownership: OwnershipTypeSchema.exactOptional(),
        sort_by: SortByTypeSchema.exactOptional(),
        dataset: DatasetFilterSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/brand-templates', sValidator('json', PublishBrandTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/brand-templates/:brandTemplateId',
    sValidator('param', z.object({ brandTemplateId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates/:brandTemplateId/dataset',
    sValidator('param', z.object({ brandTemplateId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/comments', sValidator('json', CreateCommentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs/:designId/comments/:threadId/replies',
    sValidator(
      'param',
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'The number of replies to return.' })
          .exactOptional(),
        continuation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments/:threadId/replies',
    sValidator(
      'param',
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    ),
    sValidator('json', CreateReplyV2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId',
    sValidator(
      'param',
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId/replies/:replyId',
    sValidator(
      'param',
      z.object({
        designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
        replyId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments',
    sValidator('param', z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator('json', CreateThreadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/connect/keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs',
    sValidator(
      'query',
      z.object({
        query: z.string().max(255).exactOptional(),
        continuation: z.string().exactOptional(),
        ownership: OwnershipTypeSchema.exactOptional(),
        sort_by: SortByTypeSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/designs', sValidator('json', CreateDesignRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs/:designId',
    sValidator('param', z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/pages',
    sValidator('param', z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(500),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/export-formats',
    sValidator('param', z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/dataset',
    sValidator('param', z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/print-partner/designs',
    sValidator('json', CreatePrintPartnerDesignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/print-partner/designs/:designId',
    sValidator('param', z.object({ designId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      z.object({
        bleed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(150000),
          )
          .default(3000)
          .exactOptional(),
        min_pages: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(500),
          )
          .exactOptional(),
        max_pages: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(500),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/generations', sValidator('json', CreateDesignGenerationJobRequestV2Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/generations/:jobId',
    sValidator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/^[a-zA-Z0-9_-]{1,50}$/)
          .meta({ examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/imports', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/imports/:jobId',
    sValidator('param', z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/url-imports', sValidator('json', CreateUrlImportJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/url-imports/:jobId',
    sValidator('param', z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-to-design-imports',
    sValidator('json', CreateImageToDesignImportJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-to-design-imports/:jobId',
    sValidator('param', z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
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
    sValidator('param', z.object({ exportId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId',
    sValidator('param', z.object({ folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    sValidator('param', z.object({ folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    sValidator('param', z.object({ folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator('json', UpdateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId/items',
    sValidator('param', z.object({ folderId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      z.object({
        continuation: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'The number of folder items to return.' })
          .exactOptional(),
        item_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FolderItemTypeSchema),
          )
          .default(['design', 'folder', 'image'])
          .exactOptional(),
        sort_by: FolderItemSortBySchema.exactOptional(),
        pin_status: FolderItemPinStatusSchema.exactOptional(),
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
    sValidator('param', z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-transformations',
    sValidator('json', CreateImageTransformationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-transformations/:jobId',
    sValidator('param', z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/merges', sValidator('json', CreateDesignMergeJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/merges/:jobId',
    sValidator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/^[a-zA-Z0-9_-]{1,50}$/)
          .meta({ examples: ['a7by3wd-abc123'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/oauth/token',
    sValidator(
      'form',
      z.union([
        z.intersection(
          ExchangeAuthCodeRequestSchema,
          z.object({ grant_type: z.literal('authorization_code') }),
        ),
        z.intersection(
          ExchangeRefreshTokenRequestSchema,
          z.object({ grant_type: z.literal('refresh_token') }),
        ),
        z.intersection(
          ExchangeClientCredentialsRequestSchema,
          z.object({ grant_type: z.literal('client_credentials') }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/oauth/introspect', sValidator('form', IntrospectTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/oauth/revoke', sValidator('form', RevokeTokensRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/oidc/jwks', (c) => { throw new Error('Not implemented') })
  .get('/v1/oidc/userinfo', (c) => { throw new Error('Not implemented') })
  .post('/v1/resizes', sValidator('json', CreateDesignResizeJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/resizes/:jobId',
    sValidator('param', z.object({ jobId: z.string().regex(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get('/v1/users/me/capabilities', (c) => { throw new Error('Not implemented') })
  .get('/v1/users/me/profile', (c) => { throw new Error('Not implemented') })
