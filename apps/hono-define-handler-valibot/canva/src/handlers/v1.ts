import { Hono } from 'hono'
import {
  getV1DesignsDesignIdAnalyticsHandler,
  getV1DesignsDesignIdAnalyticsViewersHandler,
  getV1DesignsDesignIdAnalyticsViewsOverTimeHandler,
  postV1DesignsDesignIdAnalyticsPageViewsHandler,
  getV1DesignsDesignIdAnalyticsLinksHandler,
  getV1AppsAppIdJwksHandler,
  getV1AssetsAssetIdHandler,
  deleteV1AssetsAssetIdHandler,
  patchV1AssetsAssetIdHandler,
  postV1AssetUploadsHandler,
  getV1AssetUploadsJobIdHandler,
  postV1UrlAssetUploadsHandler,
  getV1UrlAssetUploadsJobIdHandler,
  postV1AutofillsHandler,
  getV1AutofillsJobIdHandler,
  getV1BrandTemplatesHandler,
  postV1BrandTemplatesHandler,
  getV1BrandTemplatesBrandTemplateIdHandler,
  getV1BrandTemplatesBrandTemplateIdDatasetHandler,
  postV1CommentsHandler,
  getV1DesignsDesignIdCommentsThreadIdRepliesHandler,
  postV1DesignsDesignIdCommentsThreadIdRepliesHandler,
  getV1DesignsDesignIdCommentsThreadIdHandler,
  getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdHandler,
  postV1DesignsDesignIdCommentsHandler,
  getV1ConnectKeysHandler,
  getV1DesignsHandler,
  postV1DesignsHandler,
  getV1DesignsDesignIdHandler,
  getV1DesignsDesignIdPagesHandler,
  getV1DesignsDesignIdExportFormatsHandler,
  getV1DesignsDesignIdDatasetHandler,
  postV1PrintPartnerDesignsHandler,
  getV1PrintPartnerDesignsDesignIdHandler,
  postV1GenerationsHandler,
  getV1GenerationsJobIdHandler,
  postV1ImportsHandler,
  getV1ImportsJobIdHandler,
  postV1UrlImportsHandler,
  getV1UrlImportsJobIdHandler,
  postV1ImageToDesignImportsHandler,
  getV1ImageToDesignImportsJobIdHandler,
  postV1ExportsHandler,
  postV1PrintPartnerExportsHandler,
  getV1ExportsExportIdHandler,
  getV1FoldersFolderIdHandler,
  deleteV1FoldersFolderIdHandler,
  patchV1FoldersFolderIdHandler,
  getV1FoldersFolderIdItemsHandler,
  postV1FoldersMoveHandler,
  postV1FoldersHandler,
  postV1ImageGenerationsHandler,
  getV1ImageGenerationsJobIdHandler,
  postV1ImageTransformationsHandler,
  getV1ImageTransformationsJobIdHandler,
  postV1MergesHandler,
  getV1MergesJobIdHandler,
  postV1OauthTokenHandler,
  postV1OauthIntrospectHandler,
  postV1OauthRevokeHandler,
  getV1OidcJwksHandler,
  getV1OidcUserinfoHandler,
  postV1ResizesHandler,
  getV1ResizesJobIdHandler,
  getV1UsersMeHandler,
  getV1UsersMeCapabilitiesHandler,
  getV1UsersMeProfileHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/designs/:designId/analytics',
    getV1DesignsDesignIdAnalyticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/designs/:designId/analytics/viewers',
    getV1DesignsDesignIdAnalyticsViewersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/designs/:designId/analytics/views-over-time',
    getV1DesignsDesignIdAnalyticsViewsOverTimeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/designs/:designId/analytics/page-views',
    postV1DesignsDesignIdAnalyticsPageViewsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/designs/:designId/analytics/links',
    getV1DesignsDesignIdAnalyticsLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/apps/:appId/jwks',
    getV1AppsAppIdJwksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/assets/:assetId',
    getV1AssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/assets/:assetId',
    deleteV1AssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/assets/:assetId',
    patchV1AssetsAssetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/asset-uploads',
    postV1AssetUploadsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/asset-uploads/:jobId',
    getV1AssetUploadsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/url-asset-uploads',
    postV1UrlAssetUploadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/url-asset-uploads/:jobId',
    getV1UrlAssetUploadsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/autofills',
    postV1AutofillsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/autofills/:jobId',
    getV1AutofillsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/brand-templates',
    getV1BrandTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/brand-templates',
    postV1BrandTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/brand-templates/:brandTemplateId',
    getV1BrandTemplatesBrandTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/brand-templates/:brandTemplateId/dataset',
    getV1BrandTemplatesBrandTemplateIdDatasetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/comments',
    postV1CommentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/designs/:designId/comments/:threadId/replies',
    getV1DesignsDesignIdCommentsThreadIdRepliesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/designs/:designId/comments/:threadId/replies',
    postV1DesignsDesignIdCommentsThreadIdRepliesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/designs/:designId/comments/:threadId',
    getV1DesignsDesignIdCommentsThreadIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/designs/:designId/comments/:threadId/replies/:replyId',
    getV1DesignsDesignIdCommentsThreadIdRepliesReplyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/designs/:designId/comments',
    postV1DesignsDesignIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connect/keys',
    getV1ConnectKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/designs',
    getV1DesignsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/designs',
    postV1DesignsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/designs/:designId',
    getV1DesignsDesignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/designs/:designId/pages',
    getV1DesignsDesignIdPagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/designs/:designId/export-formats',
    getV1DesignsDesignIdExportFormatsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/designs/:designId/dataset',
    getV1DesignsDesignIdDatasetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/print-partner/designs',
    postV1PrintPartnerDesignsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/print-partner/designs/:designId',
    getV1PrintPartnerDesignsDesignIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/generations',
    postV1GenerationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/generations/:jobId',
    getV1GenerationsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/imports',
    postV1ImportsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/imports/:jobId',
    getV1ImportsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/url-imports',
    postV1UrlImportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/url-imports/:jobId',
    getV1UrlImportsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/image-to-design-imports',
    postV1ImageToDesignImportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/image-to-design-imports/:jobId',
    getV1ImageToDesignImportsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/exports',
    postV1ExportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/print-partner/exports',
    postV1PrintPartnerExportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/exports/:exportId',
    getV1ExportsExportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/folders/:folderId',
    getV1FoldersFolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/folders/:folderId',
    deleteV1FoldersFolderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/folders/:folderId',
    patchV1FoldersFolderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/folders/:folderId/items',
    getV1FoldersFolderIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/folders/move',
    postV1FoldersMoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/folders',
    postV1FoldersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/image-generations',
    postV1ImageGenerationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/image-generations/:jobId',
    getV1ImageGenerationsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/image-transformations',
    postV1ImageTransformationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/image-transformations/:jobId',
    getV1ImageTransformationsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/merges',
    postV1MergesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/merges/:jobId',
    getV1MergesJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/oauth/token',
    postV1OauthTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/oauth/introspect',
    postV1OauthIntrospectHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/oauth/revoke',
    postV1OauthRevokeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/oidc/jwks',
    getV1OidcJwksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/oidc/userinfo',
    getV1OidcUserinfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/resizes',
    postV1ResizesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/resizes/:jobId',
    getV1ResizesJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/me',
    getV1UsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/me/capabilities',
    getV1UsersMeCapabilitiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/me/profile',
    getV1UsersMeProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
