import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({ designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/viewers',
    tbValidator(
      'param',
      Type.Object({ designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        link_id: Type.Optional(
          Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$', examples: ['hddb98a3716'] }),
        ),
        first_viewed_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        continuation: Type.Optional(
          Type.String({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/views-over-time',
    tbValidator(
      'param',
      Type.Object({ designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        start_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        timezone: Type.Optional(Type.String({ examples: ['600'], default: '+00:00' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        continuation: Type.Optional(
          Type.String({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/analytics/page-views',
    tbValidator(
      'param',
      Type.Object({ designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    tbValidator('json', GetDesignAnalyticsPageViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/links',
    tbValidator(
      'param',
      Type.Object({ designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        continuation: Type.Optional(
          Type.String({
            examples: [
              'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:appId/jwks',
    tbValidator('param', Type.Object({ appId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/:assetId',
    tbValidator(
      'param',
      Type.Object({ assetId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/assets/:assetId',
    tbValidator(
      'param',
      Type.Object({ assetId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/assets/:assetId',
    tbValidator(
      'param',
      Type.Object({ assetId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    tbValidator('json', UpdateAssetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/asset-uploads', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asset-uploads/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/url-asset-uploads',
    tbValidator('json', CreateUrlAssetUploadJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/url-asset-uploads/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/autofills', tbValidator('json', CreateDesignAutofillJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/autofills/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        continuation: Type.Optional(Type.String()),
        limit: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ownership: Type.Optional(OwnershipTypeSchema),
        sort_by: Type.Optional(SortByTypeSchema),
        dataset: Type.Optional(DatasetFilterSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/brand-templates', tbValidator('json', PublishBrandTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/brand-templates/:brandTemplateId',
    tbValidator(
      'param',
      Type.Object({ brandTemplateId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates/:brandTemplateId/dataset',
    tbValidator(
      'param',
      Type.Object({ brandTemplateId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/comments', tbValidator('json', CreateCommentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs/:designId/comments/:threadId/replies',
    tbValidator(
      'param',
      Type.Object({
        designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
        threadId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        continuation: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments/:threadId/replies',
    tbValidator(
      'param',
      Type.Object({
        designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
        threadId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
      }),
    ),
    tbValidator('json', CreateReplyV2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId',
    tbValidator(
      'param',
      Type.Object({
        designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
        threadId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId/replies/:replyId',
    tbValidator(
      'param',
      Type.Object({
        designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
        threadId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
        replyId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments',
    tbValidator(
      'param',
      Type.Object({ designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    tbValidator('json', CreateThreadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/connect/keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ maxLength: 255 })),
        continuation: Type.Optional(Type.String()),
        ownership: Type.Optional(OwnershipTypeSchema),
        sort_by: Type.Optional(SortByTypeSchema),
        limit: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/designs', tbValidator('json', CreateDesignRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs/:designId',
    tbValidator(
      'param',
      Type.Object({ designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/pages',
    tbValidator(
      'param',
      Type.Object({ designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/export-formats',
    tbValidator(
      'param',
      Type.Object({ designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/dataset',
    tbValidator(
      'param',
      Type.Object({ designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/print-partner/designs',
    tbValidator('json', CreatePrintPartnerDesignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/print-partner/designs/:designId',
    tbValidator(
      'param',
      Type.Object({ designId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        bleed: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '3000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 150000,
              () => 'must be <= 150000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        min_pages: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_pages: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/generations', tbValidator('json', CreateDesignGenerationJobRequestV2Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/generations/:jobId',
    tbValidator(
      'param',
      Type.Object({
        jobId: Type.String({
          pattern: '^[a-zA-Z0-9_-]{1,50}$',
          examples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/imports', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/imports/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/url-imports', tbValidator('json', CreateUrlImportJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/url-imports/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-to-design-imports',
    tbValidator('json', CreateImageToDesignImportJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-to-design-imports/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/exports', tbValidator('json', CreateDesignExportJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/print-partner/exports',
    tbValidator('json', CreatePrintPartnerDesignExportJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/exports/:exportId',
    tbValidator(
      'param',
      Type.Object({ exportId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({ folderId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({ folderId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({ folderId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    tbValidator('json', UpdateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId/items',
    tbValidator(
      'param',
      Type.Object({ folderId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        continuation: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        item_types: Type.Optional(
          Type.Array(FolderItemTypeSchema, { default: ['design', 'folder', 'image'] }),
        ),
        sort_by: Type.Optional(FolderItemSortBySchema),
        pin_status: Type.Optional(FolderItemPinStatusSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/folders/move', tbValidator('json', MoveFolderItemRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/folders', tbValidator('json', CreateFolderRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/image-generations',
    tbValidator('json', CreateImageGenerationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-generations/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-transformations',
    tbValidator('json', CreateImageTransformationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-transformations/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/merges', tbValidator('json', CreateDesignMergeJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/merges/:jobId',
    tbValidator(
      'param',
      Type.Object({
        jobId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$', examples: ['a7by3wd-abc123'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/oauth/token', tbValidator('form', ExchangeAccessTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/oauth/introspect', tbValidator('form', IntrospectTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/oauth/revoke', tbValidator('form', RevokeTokensRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/oidc/jwks', (c) => { throw new Error('Not implemented') })
  .get('/v1/oidc/userinfo', (c) => { throw new Error('Not implemented') })
  .post('/v1/resizes', tbValidator('json', CreateDesignResizeJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/resizes/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,50}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get('/v1/users/me/capabilities', (c) => { throw new Error('Not implemented') })
  .get('/v1/users/me/profile', (c) => { throw new Error('Not implemented') })
