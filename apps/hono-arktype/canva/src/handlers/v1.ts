import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/viewers',
    sValidator('param', type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      type({
        'link_id?': type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        'first_viewed_after?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'continuation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/views-over-time',
    sValidator('param', type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      type({
        'start_time?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'end_time?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timezone?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'continuation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/analytics/page-views',
    sValidator('param', type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator('json', GetDesignAnalyticsPageViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/links',
    sValidator('param', type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'continuation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:appId/jwks',
    sValidator('param', type({ appId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/:assetId',
    sValidator('param', type({ assetId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/assets/:assetId',
    sValidator('param', type({ assetId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/assets/:assetId',
    sValidator('param', type({ assetId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator('json', UpdateAssetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/asset-uploads', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asset-uploads/:jobId',
    sValidator('param', type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/url-asset-uploads',
    sValidator('json', CreateUrlAssetUploadJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/url-asset-uploads/:jobId',
    sValidator('param', type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/autofills', sValidator('json', CreateDesignAutofillJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/autofills/:jobId',
    sValidator('param', type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'continuation?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'ownership?': OwnershipTypeSchema,
        'sort_by?': SortByTypeSchema,
        'dataset?': DatasetFilterSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/brand-templates', sValidator('json', PublishBrandTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/brand-templates/:brandTemplateId',
    sValidator('param', type({ brandTemplateId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates/:brandTemplateId/dataset',
    sValidator('param', type({ brandTemplateId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/comments', sValidator('json', CreateCommentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs/:designId/comments/:threadId/replies',
    sValidator(
      'param',
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          )
          .describe('The number of replies to return.'),
        'continuation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments/:threadId/replies',
    sValidator(
      'param',
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    ),
    sValidator('json', CreateReplyV2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId',
    sValidator(
      'param',
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId/replies/:replyId',
    sValidator(
      'param',
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        replyId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments',
    sValidator('param', type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator('json', CreateThreadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/connect/keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs',
    sValidator(
      'query',
      type({
        'query?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'continuation?': 'string',
        'ownership?': OwnershipTypeSchema,
        'sort_by?': SortByTypeSchema,
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/designs', sValidator('json', CreateDesignRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs/:designId',
    sValidator('param', type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/pages',
    sValidator('param', type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 200',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/export-formats',
    sValidator('param', type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/dataset',
    sValidator('param', type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/print-partner/designs',
    sValidator('json', CreatePrintPartnerDesignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/print-partner/designs/:designId',
    sValidator('param', type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      type({
        'bleed?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 150000',
          ),
        'min_pages?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
          ),
        'max_pages?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/generations', sValidator('json', CreateDesignGenerationJobRequestV2Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/generations/:jobId',
    sValidator('param', type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/imports', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/imports/:jobId',
    sValidator('param', type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/url-imports', sValidator('json', CreateUrlImportJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/url-imports/:jobId',
    sValidator('param', type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-to-design-imports',
    sValidator('json', CreateImageToDesignImportJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-to-design-imports/:jobId',
    sValidator('param', type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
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
    sValidator('param', type({ exportId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId',
    sValidator('param', type({ folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    sValidator('param', type({ folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    sValidator('param', type({ folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator('json', UpdateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId/items',
    sValidator('param', type({ folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    sValidator(
      'query',
      type({
        'continuation?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          )
          .describe('The number of folder items to return.'),
        'item_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(FolderItemTypeSchema).array(),
        ),
        'sort_by?': FolderItemSortBySchema,
        'pin_status?': FolderItemPinStatusSchema,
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
    sValidator('param', type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-transformations',
    sValidator('json', CreateImageTransformationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-transformations/:jobId',
    sValidator('param', type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/merges', sValidator('json', CreateDesignMergeJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/merges/:jobId',
    sValidator('param', type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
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
    sValidator('param', type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get('/v1/users/me/capabilities', (c) => { throw new Error('Not implemented') })
  .get('/v1/users/me/profile', (c) => { throw new Error('Not implemented') })
