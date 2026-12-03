import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GetDesignAnalyticsPageViewsRequestSchema,
  CreateUrlAssetUploadJobRequestSchema,
  UpdateAssetRequestSchema,
  CreateDesignAutofillJobRequestSchema,
  PublishBrandTemplateRequestSchema,
  CreateCommentRequestSchema,
  CreateReplyV2RequestSchema,
  CreateThreadRequestSchema,
  CreateDesignRequestSchema,
  CreatePrintPartnerDesignRequestSchema,
  CreateDesignGenerationJobRequestV2Schema,
  CreateUrlImportJobRequestSchema,
  CreateImageToDesignImportJobRequestSchema,
  CreateDesignExportJobRequestSchema,
  CreatePrintPartnerDesignExportJobRequestSchema,
  FolderItemTypeSchema,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/viewers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          link_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
              jsonSchemaExamples: ['hddb98a3716'],
            }),
          ),
          first_viewed_after: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [1745452800] }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [50] }),
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/views-over-time',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [1745452800] }),
          ),
          end_time: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [1748044800] }),
          ),
          timezone: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('+00:00')),
          ).annotate({ jsonSchemaExamples: ['600'] }),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [50] }),
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/analytics/page-views',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GetDesignAnalyticsPageViewsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/analytics/links',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [50] }),
          continuation: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'RkFGMgXlsVTDbMd:MR3L0QjiaUzycIAjx0yMyuNiV0OildoiOwL0x32G4NjNu4FwtAQNxowUQNMMYN',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/apps/:appId/jwks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets/:assetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/assets/:assetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/assets/:assetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ assetId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateAssetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/asset-uploads', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/asset-uploads/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/url-asset-uploads',
    sValidator('json', Schema.toStandardSchemaV1(CreateUrlAssetUploadJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/url-asset-uploads/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/autofills',
    sValidator('json', Schema.toStandardSchemaV1(CreateDesignAutofillJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/autofills/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          continuation: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          ownership: Schema.Literals(['any', 'owned', 'shared']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('any')),
          ),
          sort_by: Schema.Literals([
            'relevance',
            'modified_descending',
            'modified_ascending',
            'title_descending',
            'title_ascending',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
          dataset: Schema.Literals(['any', 'non_empty']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('any')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/brand-templates',
    sValidator('json', Schema.toStandardSchemaV1(PublishBrandTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates/:brandTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brandTemplateId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brand-templates/:brandTemplateId/dataset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brandTemplateId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/comments',
    sValidator('json', Schema.toStandardSchemaV1(CreateCommentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId/replies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ description: 'The number of replies to return.' }),
          continuation: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments/:threadId/replies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateReplyV2RequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/comments/:threadId/replies/:replyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          threadId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
          replyId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs/:designId/comments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateThreadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/connect/keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/designs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          continuation: Schema.optionalKey(Schema.String),
          ownership: Schema.Literals(['any', 'owned', 'shared']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('any')),
          ),
          sort_by: Schema.Literals([
            'relevance',
            'modified_descending',
            'modified_ascending',
            'title_descending',
            'title_ascending',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/designs',
    sValidator('json', Schema.toStandardSchemaV1(CreateDesignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/pages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/export-formats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/designs/:designId/dataset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/print-partner/designs',
    sValidator('json', Schema.toStandardSchemaV1(CreatePrintPartnerDesignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/print-partner/designs/:designId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ designId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bleed: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(150000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(3000))),
          min_pages: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(500),
              ),
          ),
          max_pages: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(500),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/generations',
    sValidator('json', Schema.toStandardSchemaV1(CreateDesignGenerationJobRequestV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/generations/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
            jsonSchemaExamples: ['f81b26fd-a33d-4c2d-9e8c-4a7aca798b17'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/imports', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/imports/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/url-imports',
    sValidator('json', Schema.toStandardSchemaV1(CreateUrlImportJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/url-imports/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-to-design-imports',
    sValidator('json', Schema.toStandardSchemaV1(CreateImageToDesignImportJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-to-design-imports/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/exports',
    sValidator('json', Schema.toStandardSchemaV1(CreateDesignExportJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/print-partner/exports',
    sValidator('json', Schema.toStandardSchemaV1(CreatePrintPartnerDesignExportJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/exports/:exportId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ exportId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:folderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/folders/:folderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateFolderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:folderId/items',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ folderId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          continuation: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ description: 'The number of folder items to return.' }),
          item_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(FolderItemTypeSchema)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['design', 'folder', 'image']))),
          sort_by: Schema.Literals([
            'created_ascending',
            'created_descending',
            'modified_ascending',
            'modified_descending',
            'title_ascending',
            'title_descending',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('modified_descending'))),
          pin_status: Schema.Literals(['any', 'pinned'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('any')))
            .annotate({ description: 'Filter folder items by their pinned status.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders/move',
    sValidator('json', Schema.toStandardSchemaV1(MoveFolderItemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    sValidator('json', Schema.toStandardSchemaV1(CreateFolderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-generations',
    sValidator('json', Schema.toStandardSchemaV1(CreateImageGenerationJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-generations/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/image-transformations',
    sValidator('json', Schema.toStandardSchemaV1(CreateImageTransformationJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/image-transformations/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/merges',
    sValidator('json', Schema.toStandardSchemaV1(CreateDesignMergeJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/merges/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)).annotate({
            jsonSchemaExamples: ['a7by3wd-abc123'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/oauth/token',
    sValidator('form', Schema.toStandardSchemaV1(ExchangeAccessTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/oauth/introspect',
    sValidator('form', Schema.toStandardSchemaV1(IntrospectTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/oauth/revoke',
    sValidator('form', Schema.toStandardSchemaV1(RevokeTokensRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/oidc/jwks', (c) => { throw new Error('Not implemented') })
  .get('/v1/oidc/userinfo', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/resizes',
    sValidator('json', Schema.toStandardSchemaV1(CreateDesignResizeJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/resizes/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,50}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get('/v1/users/me/capabilities', (c) => { throw new Error('Not implemented') })
  .get('/v1/users/me/profile', (c) => { throw new Error('Not implemented') })
