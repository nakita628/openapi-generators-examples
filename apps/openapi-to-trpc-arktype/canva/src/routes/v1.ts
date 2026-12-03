import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAssetUploadJobResponseSchema,
  CreateCommentRequestSchema,
  CreateCommentResponseSchema,
  CreateDesignAutofillJobRequestSchema,
  CreateDesignAutofillJobResponseSchema,
  CreateDesignExportJobRequestSchema,
  CreateDesignExportJobResponseSchema,
  CreateDesignGenerationJobRequestV2Schema,
  CreateDesignGenerationJobResponseV2Schema,
  CreateDesignImportJobResponseSchema,
  CreateDesignMergeJobRequestSchema,
  CreateDesignMergeJobResponseSchema,
  CreateDesignRequestSchema,
  CreateDesignResizeJobRequestSchema,
  CreateDesignResizeJobResponseSchema,
  CreateDesignResponseSchema,
  CreateFolderRequestSchema,
  CreateFolderResponseSchema,
  CreateImageGenerationJobRequestSchema,
  CreateImageGenerationJobResponseSchema,
  CreateImageToDesignImportJobRequestSchema,
  CreateImageToDesignImportJobResponseSchema,
  CreateImageTransformationJobRequestSchema,
  CreateImageTransformationJobResponseSchema,
  CreatePrintPartnerDesignExportJobRequestSchema,
  CreatePrintPartnerDesignExportJobResponseSchema,
  CreatePrintPartnerDesignRequestSchema,
  CreatePrintPartnerDesignResponseSchema,
  CreateReplyV2ResponseSchema,
  CreateThreadResponseSchema,
  CreateUrlAssetUploadJobRequestSchema,
  CreateUrlAssetUploadJobResponseSchema,
  CreateUrlImportJobRequestSchema,
  CreateUrlImportJobResponseSchema,
  DatasetFilterSchema,
  ExchangeAccessTokenResponseSchema,
  FolderItemPinStatusSchema,
  FolderItemSortBySchema,
  FolderItemTypeSchema,
  GetAppJwksResponseSchema,
  GetAssetResponseSchema,
  GetAssetUploadJobResponseSchema,
  GetBrandTemplateDatasetResponseSchema,
  GetBrandTemplateResponseSchema,
  GetDesignAnalyticsLinksResponseSchema,
  GetDesignAnalyticsPageViewsResponseSchema,
  GetDesignAnalyticsResponseSchema,
  GetDesignAnalyticsViewersResponseSchema,
  GetDesignAnalyticsViewsOverTimeResponseSchema,
  GetDesignAutofillJobResponseSchema,
  GetDesignDatasetResponseSchema,
  GetDesignExportFormatsResponseSchema,
  GetDesignExportJobResponseSchema,
  GetDesignGenerationJobResponseV2Schema,
  GetDesignImportJobResponseSchema,
  GetDesignMergeJobResponseSchema,
  GetDesignPagesResponseSchema,
  GetDesignResizeJobResponseSchema,
  GetDesignResponseSchema,
  GetFolderResponseSchema,
  GetImageGenerationJobResponseSchema,
  GetImageToDesignImportJobResponseSchema,
  GetImageTransformationJobResponseSchema,
  GetListDesignResponseSchema,
  GetPrintPartnerDesignResponseSchema,
  GetReplyResponseSchema,
  GetSigningPublicKeysResponseSchema,
  GetThreadResponseSchema,
  GetUrlAssetUploadJobResponseSchema,
  GetUrlImportJobResponseSchema,
  GetUserCapabilitiesResponseSchema,
  IntrospectTokenResponseSchema,
  JsonWebKeySetSchema,
  ListBrandTemplatesResponseSchema,
  ListFolderItemsResponseSchema,
  ListRepliesResponseSchema,
  MoveFolderItemRequestSchema,
  OwnershipTypeSchema,
  PageViewFilterSchema,
  PublishBrandTemplateRequestSchema,
  PublishBrandTemplateResponseSchema,
  RevokeTokensResponseSchema,
  SortByTypeSchema,
  UpdateAssetResponseSchema,
  UpdateFolderResponseSchema,
  UserInfoResponseSchema,
  UserProfileResponseSchema,
  UsersMeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1DesignsDesignIdAnalytics: t.procedure
    .input(type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsViewers: t.procedure
    .input(
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        'link_id?': type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        'first_viewed_after?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'continuation?': 'string',
      }),
    )
    .output(GetDesignAnalyticsViewersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsViewsOverTime: t.procedure
    .input(
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        'start_time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'end_time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'timezone?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'continuation?': 'string',
      }),
    )
    .output(GetDesignAnalyticsViewsOverTimeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdAnalyticsPageViews: t.procedure
    .input(
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        page_ids: type('string[]')
          .and(type('1 <= unknown[] <= 100'))
          .describe('The design page IDs to retrieve view duration data for.'),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ).describe('The maximum number of page results to return per page.'),
        'continuation?': type('string').describe(
          'If the success response contains a continuation token, there are more page results you can list. You can use this token in the request body and retrieve more page results from the list.\n\nTo retrieve all page results, you might need to make multiple requests.',
        ),
        'filter?': PageViewFilterSchema,
      }),
    )
    .output(GetDesignAnalyticsPageViewsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdAnalyticsLinks: t.procedure
    .input(
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'continuation?': 'string',
      }),
    )
    .output(GetDesignAnalyticsLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsAppIdJwks: t.procedure
    .input(type({ appId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetAppJwksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AssetsAssetId: t.procedure
    .input(type({ assetId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AssetsAssetId: t.procedure
    .input(type({ assetId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AssetsAssetId: t.procedure
    .input(
      type({
        assetId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The name of the asset. This is shown in the Canva UI.\nWhen this field is undefined or empty, nothing is updated.',
          ),
        'tags?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 50'))
          .describe(
            'The replacement tags for the asset.\nWhen this field is undefined, nothing is updated.',
          ),
      }),
    )
    .output(UpdateAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AssetUploads: t.procedure.output(CreateAssetUploadJobResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AssetUploadsJobId: t.procedure
    .input(type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetAssetUploadJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UrlAssetUploads: t.procedure
    .input(CreateUrlAssetUploadJobRequestSchema)
    .output(CreateUrlAssetUploadJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UrlAssetUploadsJobId: t.procedure
    .input(type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetUrlAssetUploadJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Autofills: t.procedure
    .input(CreateDesignAutofillJobRequestSchema)
    .output(CreateDesignAutofillJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AutofillsJobId: t.procedure
    .input(type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignAutofillJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandTemplates: t.procedure
    .input(
      type({
        'query?': 'string',
        'continuation?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'ownership?': OwnershipTypeSchema,
        'sort_by?': SortByTypeSchema,
        'dataset?': DatasetFilterSchema,
      }),
    )
    .output(ListBrandTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BrandTemplates: t.procedure
    .input(PublishBrandTemplateRequestSchema)
    .output(PublishBrandTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandTemplatesBrandTemplateId: t.procedure
    .input(type({ brandTemplateId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetBrandTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandTemplatesBrandTemplateIdDataset: t.procedure
    .input(type({ brandTemplateId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetBrandTemplateDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Comments: t.procedure
    .input(CreateCommentRequestSchema)
    .output(CreateCommentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdCommentsThreadIdReplies: t.procedure
    .input(
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ).describe('The number of replies to return.'),
        'continuation?': 'string',
      }),
    )
    .output(ListRepliesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdCommentsThreadIdReplies: t.procedure
    .input(
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        message_plaintext: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The comment message of the reply in plaintext. This is the reply comment shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`.',
          ),
      }),
    )
    .output(CreateReplyV2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdCommentsThreadId: t.procedure
    .input(
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    )
    .output(GetThreadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdCommentsThreadIdRepliesReplyId: t.procedure
    .input(
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        threadId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        replyId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
      }),
    )
    .output(GetReplyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DesignsDesignIdComments: t.procedure
    .input(
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        message_plaintext: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The comment message in plaintext. This is the comment body shown in the Canva UI.\n\nYou can also mention users in your message by specifying their User ID and Team ID\nusing the format `[user_id:team_id]`. If the `assignee_id` parameter is specified, you\nmust mention the assignee in the message.',
          ),
        'assignee_id?': type('string').describe(
          'Lets you assign the comment to a Canva user using their User ID. You _must_ mention the\nassigned user in the `message`.',
        ),
      }),
    )
    .output(CreateThreadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectKeys: t.procedure.output(GetSigningPublicKeysResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Designs: t.procedure
    .input(
      type({
        'query?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'continuation?': 'string',
        'ownership?': OwnershipTypeSchema,
        'sort_by?': SortByTypeSchema,
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(GetListDesignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Designs: t.procedure
    .input(CreateDesignRequestSchema)
    .output(CreateDesignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignId: t.procedure
    .input(type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdPages: t.procedure
    .input(
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(GetDesignPagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdExportFormats: t.procedure
    .input(type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignExportFormatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DesignsDesignIdDataset: t.procedure
    .input(type({ designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrintPartnerDesigns: t.procedure
    .input(CreatePrintPartnerDesignRequestSchema)
    .output(CreatePrintPartnerDesignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrintPartnerDesignsDesignId: t.procedure
    .input(
      type({
        designId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        'bleed?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 150000',
        'min_pages?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
        'max_pages?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
      }),
    )
    .output(GetPrintPartnerDesignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Generations: t.procedure
    .input(CreateDesignGenerationJobRequestV2Schema)
    .output(CreateDesignGenerationJobResponseV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GenerationsJobId: t.procedure
    .input(type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignGenerationJobResponseV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Imports: t.procedure.output(CreateDesignImportJobResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ImportsJobId: t.procedure
    .input(type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignImportJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UrlImports: t.procedure
    .input(CreateUrlImportJobRequestSchema)
    .output(CreateUrlImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UrlImportsJobId: t.procedure
    .input(type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetUrlImportJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ImageToDesignImports: t.procedure
    .input(CreateImageToDesignImportJobRequestSchema)
    .output(CreateImageToDesignImportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImageToDesignImportsJobId: t.procedure
    .input(type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetImageToDesignImportJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Exports: t.procedure
    .input(CreateDesignExportJobRequestSchema)
    .output(CreateDesignExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrintPartnerExports: t.procedure
    .input(CreatePrintPartnerDesignExportJobRequestSchema)
    .output(CreatePrintPartnerDesignExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExportsExportId: t.procedure
    .input(type({ exportId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignExportJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersFolderId: t.procedure
    .input(type({ folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FoldersFolderId: t.procedure
    .input(type({ folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FoldersFolderId: t.procedure
    .input(
      type({
        folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The folder name, as shown in the Canva UI.'),
      }),
    )
    .output(UpdateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersFolderIdItems: t.procedure
    .input(
      type({
        folderId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/),
        'continuation?': 'string',
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ).describe('The number of folder items to return.'),
        'item_types?': type(FolderItemTypeSchema).array(),
        'sort_by?': FolderItemSortBySchema,
        'pin_status?': FolderItemPinStatusSchema,
      }),
    )
    .output(ListFolderItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FoldersMove: t.procedure.input(MoveFolderItemRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Folders: t.procedure
    .input(CreateFolderRequestSchema)
    .output(CreateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ImageGenerations: t.procedure
    .input(CreateImageGenerationJobRequestSchema)
    .output(CreateImageGenerationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImageGenerationsJobId: t.procedure
    .input(type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetImageGenerationJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ImageTransformations: t.procedure
    .input(CreateImageTransformationJobRequestSchema)
    .output(CreateImageTransformationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImageTransformationsJobId: t.procedure
    .input(type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetImageTransformationJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Merges: t.procedure
    .input(CreateDesignMergeJobRequestSchema)
    .output(CreateDesignMergeJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MergesJobId: t.procedure
    .input(type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignMergeJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthToken: t.procedure.output(ExchangeAccessTokenResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OauthIntrospect: t.procedure.output(IntrospectTokenResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OauthRevoke: t.procedure.output(RevokeTokensResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OidcJwks: t.procedure.output(JsonWebKeySetSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OidcUserinfo: t.procedure.output(UserInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Resizes: t.procedure
    .input(CreateDesignResizeJobRequestSchema)
    .output(CreateDesignResizeJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResizesJobId: t.procedure
    .input(type({ jobId: type('string').and(/^[a-zA-Z0-9_-]{1,50}$/) }))
    .output(GetDesignResizeJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMe: t.procedure.output(UsersMeResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersMeCapabilities: t.procedure.output(GetUserCapabilitiesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersMeProfile: t.procedure.output(UserProfileResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
