import { Elysia, t } from 'elysia'
import {
  AbTestCreateRequestVNextSchema,
  AbTestEndRequestVNextSchema,
  AbTestRerunRequestVNextSchema,
  AngleSchema,
  AttachToLangPrimaryRequestVNextSchema,
  BackgroundImageSchema,
  BatchInputContentFolderSchema,
  BatchInputJsonNodeSchema,
  BatchInputPageSchema,
  BatchInputStringSchema,
  BatchResponseContentFolderSchema,
  BatchResponseContentFolderWithErrorsSchema,
  BatchResponsePageSchema,
  BatchResponsePageWithErrorsSchema,
  BreakpointStylesSchema,
  CollectionResponseWithTotalContentFolderForwardPagingSchema,
  CollectionResponseWithTotalContentFolderVersionSchema,
  CollectionResponseWithTotalPageForwardPagingSchema,
  CollectionResponseWithTotalPageVersionSchema,
  ColorStopSchema,
  ContentCloneRequestVNextSchema,
  ContentFolderSchema,
  ContentFolderVersionSchema,
  ContentLanguageCloneRequestVNextSchema,
  ContentLanguageVariationSchema,
  ContentScheduleRequestVNextSchema,
  DetachFromLangGroupRequestVNextSchema,
  ErrorDetailSchema,
  ForwardPagingSchema,
  GradientSchema,
  LayoutSectionSchema,
  MarginSchema,
  NextPageSchema,
  PaddingSchema,
  PageSchema,
  PageVersionSchema,
  PagingSchema,
  PreviousPageSchema,
  PublicAccessRuleSchema,
  RGBAColorSchema,
  RowMetaDataSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  SideOrCornerSchema,
  SizeSchema,
  StandardErrorSchema,
  StylesSchema,
  UpdateLanguagesRequestVNextSchema,
  VersionUserSchema,
} from '../../components/schemas'
import { CmsModel } from './model'

export const cms = new Elysia()
  .model({
    AbTestCreateRequestVNext: AbTestCreateRequestVNextSchema,
    AbTestEndRequestVNext: AbTestEndRequestVNextSchema,
    AbTestRerunRequestVNext: AbTestRerunRequestVNextSchema,
    Angle: AngleSchema,
    AttachToLangPrimaryRequestVNext: AttachToLangPrimaryRequestVNextSchema,
    BackgroundImage: BackgroundImageSchema,
    BatchInputContentFolder: BatchInputContentFolderSchema,
    BatchInputJsonNode: BatchInputJsonNodeSchema,
    BatchInputPage: BatchInputPageSchema,
    BatchInputString: BatchInputStringSchema,
    BatchResponseContentFolder: BatchResponseContentFolderSchema,
    BatchResponseContentFolderWithErrors: BatchResponseContentFolderWithErrorsSchema,
    BatchResponsePage: BatchResponsePageSchema,
    BatchResponsePageWithErrors: BatchResponsePageWithErrorsSchema,
    BreakpointStyles: BreakpointStylesSchema,
    CollectionResponseWithTotalContentFolderForwardPaging:
      CollectionResponseWithTotalContentFolderForwardPagingSchema,
    CollectionResponseWithTotalContentFolderVersion:
      CollectionResponseWithTotalContentFolderVersionSchema,
    CollectionResponseWithTotalPageForwardPaging:
      CollectionResponseWithTotalPageForwardPagingSchema,
    CollectionResponseWithTotalPageVersion: CollectionResponseWithTotalPageVersionSchema,
    ColorStop: ColorStopSchema,
    ContentCloneRequestVNext: ContentCloneRequestVNextSchema,
    ContentFolder: ContentFolderSchema,
    ContentFolderVersion: ContentFolderVersionSchema,
    ContentLanguageCloneRequestVNext: ContentLanguageCloneRequestVNextSchema,
    ContentLanguageVariation: ContentLanguageVariationSchema,
    ContentScheduleRequestVNext: ContentScheduleRequestVNextSchema,
    DetachFromLangGroupRequestVNext: DetachFromLangGroupRequestVNextSchema,
    ErrorDetail: ErrorDetailSchema,
    ForwardPaging: ForwardPagingSchema,
    Gradient: GradientSchema,
    LayoutSection: LayoutSectionSchema,
    Margin: MarginSchema,
    NextPage: NextPageSchema,
    Padding: PaddingSchema,
    Page: PageSchema,
    PageVersion: PageVersionSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
    PublicAccessRule: PublicAccessRuleSchema,
    RGBAColor: RGBAColorSchema,
    RowMetaData: RowMetaDataSchema,
    SetNewLanguagePrimaryRequestVNext: SetNewLanguagePrimaryRequestVNextSchema,
    SideOrCorner: SideOrCornerSchema,
    Size: SizeSchema,
    StandardError: StandardErrorSchema,
    Styles: StylesSchema,
    UpdateLanguagesRequestVNext: UpdateLanguagesRequestVNextSchema,
    VersionUser: VersionUserSchema,
  })
  .get('/cms/pages/2026-09/landing-pages', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsPages202609LandingPagesGetPageQuery,
    response: { 200: 'CollectionResponseWithTotalPageForwardPaging', default: t.Void() },
    detail: {
      tags: ['Landing pages'],
      summary: 'Get all landing pages',
      description:
        'Retrieve a list of landing pages in your HubSpot account. This endpoint allows you to filter landing pages based on creation and update timestamps, sort them, and paginate through results. You can also choose to include archived pages or specify certain properties to be included in the response.',
      operationId: 'get-/cms/pages/2026-09/landing-pages_getPage',
      security: [{ oauth2: ['cms.pages.landing_pages.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Page',
    response: { 201: 'Page', default: t.Void() },
    detail: {
      tags: ['Landing pages'],
      summary: 'Create a landing page',
      description: 'Create a new landing page.',
      operationId: 'post-/cms/pages/2026-09/landing-pages_create',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/ab-test/create-variation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AbTestCreateRequestVNext',
    response: { 201: 'Page', default: t.Void() },
    detail: {
      tags: ['A/B tests'],
      summary: 'Create a new A/B test variation',
      description:
        'Create a new A/B test variation based on the information provided in the request body.\n',
      operationId:
        'post-/cms/pages/2026-09/landing-pages/ab-test/create-variation_createABTestVariation',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/ab-test/end', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AbTestEndRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['A/B tests'],
      summary: 'End an active A/B test',
      description: 'End an active A/B test and designate a winner.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/ab-test/end_endActiveABTest',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/ab-test/rerun', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AbTestRerunRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['A/B tests'],
      summary: 'Rerun a previous A/B test',
      description: 'Rerun a previous A/B test.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/ab-test/rerun_rerunPreviousABTest',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/batch/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputString',
    response: { 204: t.Void(), 207: 'BatchResponsePageWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Delete landing pages',
      description:
        'Delete landing pages specified by ID in the request body. Note: this is not the same as the dashboard `archive` function. To perform a dashboard `archive` send an normal update with the `archivedInDashboard` field set to `true`.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/batch/archive_archiveBatch',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/batch/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputPage',
    response: { 201: 'BatchResponsePage', 207: 'BatchResponsePageWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Create landing pages',
      description: 'Create a batch of landing pages as detailed in the request body.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/batch/create_createBatch',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsPages202609LandingPagesBatchReadReadBatchQuery,
    body: 'BatchInputString',
    response: { 200: 'BatchResponsePage', 207: 'BatchResponsePageWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve landing pages',
      description: 'Retrieve a batch of landing pages as specified in the request body.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/batch/read_readBatch',
      security: [{ oauth2: ['cms.pages.landing_pages.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/batch/update', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsPages202609LandingPagesBatchUpdateUpdateBatchQuery,
    body: 'BatchInputJsonNode',
    response: { 200: 'BatchResponsePage', 207: 'BatchResponsePageWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Update landing pages',
      description: 'Update a batch of landing pages as specified in the request body.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/batch/update_updateBatch',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/clone', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentCloneRequestVNext',
    response: { 200: 'Page', default: t.Void() },
    detail: {
      tags: ['Landing pages'],
      summary: 'Clone a landing page',
      description: 'Create a copy of an existing landing page.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/clone_clone',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/pages/2026-09/landing-pages/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsPages202609LandingPagesFoldersGetFoldersPageQuery,
    response: { 200: 'CollectionResponseWithTotalContentFolderForwardPaging', default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Get all landing page folders',
      description:
        'Get the list of Landing Page Folders. Supports paging and filtering. This method would be useful for an integration that examined these models and used an external service to suggest edits.\n',
      operationId: 'get-/cms/pages/2026-09/landing-pages/folders_getFoldersPage',
      security: [{ oauth2: ['cms.pages.landing_pages.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/folders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentFolder',
    response: { 201: 'ContentFolder', default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Create a landing page folder',
      description: 'Create a new folder for landing pages.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/folders_createFolder',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/folders/batch/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputString',
    response: { 204: t.Void(), 207: 'BatchResponseContentFolderWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Delete folders',
      description: 'Delete a batch of folders as specified in the request body.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/folders/batch/archive_archiveFolders',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/folders/batch/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputContentFolder',
    response: {
      201: 'BatchResponseContentFolder',
      207: 'BatchResponseContentFolderWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Create folders',
      description: 'Create a batch of folders as detailed in the request body.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/folders/batch/create_createFolders',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/folders/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsPages202609LandingPagesFoldersBatchReadReadFoldersQuery,
    body: 'BatchInputString',
    response: {
      200: 'BatchResponseContentFolder',
      207: 'BatchResponseContentFolderWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Folders'],
      summary: 'Retrieve folders',
      description: 'Retrieve a batch of landing page folders as identified in the request body.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/folders/batch/read_readFolders',
      security: [{ oauth2: ['cms.pages.landing_pages.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/folders/batch/update', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsPages202609LandingPagesFoldersBatchUpdateUpdateFoldersQuery,
    body: 'BatchInputJsonNode',
    response: {
      200: 'BatchResponseContentFolder',
      207: 'BatchResponseContentFolderWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Update folders',
      description: 'Update a batch of landing page folders as specified in the request body.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/folders/batch/update_updateFolders',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/pages/2026-09/landing-pages/folders/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsPages202609LandingPagesFoldersObjectIdGetFolderByIdParams,
    query: CmsModel.getCmsPages202609LandingPagesFoldersObjectIdGetFolderByIdQuery,
    response: { 200: 'ContentFolder', default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Retrieve a landing page folder',
      description: 'Retrieve a landing page folder, specified by its ID.',
      operationId: 'get-/cms/pages/2026-09/landing-pages/folders/{objectId}_getFolderById',
      security: [{ oauth2: ['cms.pages.landing_pages.read'] }, { oauth2: ['content'] }],
    },
  })
  .delete('/cms/pages/2026-09/landing-pages/folders/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.deleteCmsPages202609LandingPagesFoldersObjectIdArchiveFolderParams,
    query: CmsModel.deleteCmsPages202609LandingPagesFoldersObjectIdArchiveFolderQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Delete a landing page folder',
      description: 'Delete a landing page folder, specified by its ID.',
      operationId: 'delete-/cms/pages/2026-09/landing-pages/folders/{objectId}_archiveFolder',
      security: [{ oauth2: ['content'] }],
    },
  })
  .patch('/cms/pages/2026-09/landing-pages/folders/:objectId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsPages202609LandingPagesFoldersObjectIdUpdateFolderParams,
    query: CmsModel.patchCmsPages202609LandingPagesFoldersObjectIdUpdateFolderQuery,
    body: 'ContentFolder',
    response: { 200: 'ContentFolder', default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Update a landing page folder',
      description:
        'Partially update a landing page folder, specified by the folder ID. You only need to specify the details values that you are modifying.\n',
      operationId: 'patch-/cms/pages/2026-09/landing-pages/folders/{objectId}_updateFolder',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/pages/2026-09/landing-pages/folders/:objectId/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      CmsModel.getCmsPages202609LandingPagesFoldersObjectIdRevisionsGetFolderPreviousVersionsParams,
    query:
      CmsModel.getCmsPages202609LandingPagesFoldersObjectIdRevisionsGetFolderPreviousVersionsQuery,
    response: { 200: 'CollectionResponseWithTotalContentFolderVersion', default: t.Void() },
    detail: {
      tags: ['Folders'],
      summary: 'Retrieves previous versions of a folder',
      description: 'Retrieves all the previous versions of a landing page folder.',
      operationId:
        'get-/cms/pages/2026-09/landing-pages/folders/{objectId}/revisions_getFolderPreviousVersions',
      security: [{ oauth2: ['cms.pages.landing_pages.read'] }, { oauth2: ['content'] }],
    },
  })
  .get(
    '/cms/pages/2026-09/landing-pages/folders/:objectId/revisions/:revisionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdGetFolderPreviousVersionParams,
      response: { 200: 'ContentFolderVersion', default: t.Void() },
      detail: {
        tags: ['Folders'],
        summary: 'Retrieve a previous version of a folder',
        description:
          'Retrieve a previous version of a folder, specified by the folder ID and revision ID.',
        operationId:
          'get-/cms/pages/2026-09/landing-pages/folders/{objectId}/revisions/{revisionId}_getFolderPreviousVersion',
        security: [{ oauth2: ['cms.pages.landing_pages.read'] }, { oauth2: ['content'] }],
      },
    },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/folders/:objectId/revisions/:revisionId/restore',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestoreRestoreFolderPreviousVersionParams,
      response: { 200: 'ContentFolder', default: t.Void() },
      detail: {
        tags: ['Folders'],
        summary: 'Restore a previous version of a folder',
        description: 'Takes a specified version of a landing page folder and restores it.',
        operationId:
          'post-/cms/pages/2026-09/landing-pages/folders/{objectId}/revisions/{revisionId}/restore_restoreFolderPreviousVersion',
        security: [{ oauth2: ['content'] }],
      },
    },
  )
  .post('/cms/pages/2026-09/landing-pages/multi-language/attach-to-lang-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttachToLangPrimaryRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Add a landing page to a multi-language group',
      description: 'Attach a landing page to a multi-language group.',
      operationId:
        'post-/cms/pages/2026-09/landing-pages/multi-language/attach-to-lang-group_attachToLangGroup',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/create-language-variation',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'ContentLanguageCloneRequestVNext',
      response: { 200: 'Page', default: t.Void() },
      detail: {
        tags: ['Multi-language'],
        summary: 'Create a new language variation',
        description:
          'Create a new language variation from an existing landing page. The variation will be a copy of the draft state of the source page. To preview the content, you can [retrieve the draft of the source landing page](/api-reference/latest/cms/pages/landing-pages/drafts/get-landing-page-draft).',
        operationId:
          'post-/cms/pages/2026-09/landing-pages/multi-language/create-language-variation_createLangVariation',
        security: [{ oauth2: ['content'] }],
      },
    },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/multi-language/detach-from-lang-group',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'DetachFromLangGroupRequestVNext',
      response: { default: t.Void() },
      detail: {
        tags: ['Multi-language'],
        summary: 'Remove a landing page from a multi-language group',
        description: 'Detach a landing page from a multi-language group.',
        operationId:
          'post-/cms/pages/2026-09/landing-pages/multi-language/detach-from-lang-group_detachFromLangGroup',
        security: [{ oauth2: ['content'] }],
      },
    },
  )
  .put('/cms/pages/2026-09/landing-pages/multi-language/set-new-lang-primary', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetNewLanguagePrimaryRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Website pages'],
      summary: 'Set a new primary language',
      description: 'Set a landing page as the primary language of a multi-language group.',
      operationId:
        'put-/cms/pages/2026-09/landing-pages/multi-language/set-new-lang-primary_setLangPrimary',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/multi-language/update-languages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateLanguagesRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Update languages of multi-language group',
      description: 'Explicitly set new languages for each landing page in a multi-language group.',
      operationId:
        'post-/cms/pages/2026-09/landing-pages/multi-language/update-languages_updateLangs',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/schedule', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentScheduleRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Landing pages'],
      summary: 'Schedule landing page publishing',
      description: 'Schedule a landing page to be published.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/schedule_schedule',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/pages/2026-09/landing-pages/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsPages202609LandingPagesObjectIdGetByIdParams,
    query: CmsModel.getCmsPages202609LandingPagesObjectIdGetByIdQuery,
    response: { 200: 'Page', default: t.Void() },
    detail: {
      tags: ['Landing pages'],
      summary: 'Retrieve a landing page',
      description: 'Retrieve a landing page, specified by its ID.',
      operationId: 'get-/cms/pages/2026-09/landing-pages/{objectId}_getById',
      security: [{ oauth2: ['cms.pages.landing_pages.read'] }, { oauth2: ['content'] }],
    },
  })
  .delete('/cms/pages/2026-09/landing-pages/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.deleteCmsPages202609LandingPagesObjectIdArchiveParams,
    query: CmsModel.deleteCmsPages202609LandingPagesObjectIdArchiveQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Landing pages'],
      summary: 'Delete a landing page',
      description: 'Delete a landing page, specified by its ID.',
      operationId: 'delete-/cms/pages/2026-09/landing-pages/{objectId}_archive',
      security: [{ oauth2: ['content'] }],
    },
  })
  .patch('/cms/pages/2026-09/landing-pages/:objectId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsPages202609LandingPagesObjectIdUpdateParams,
    query: CmsModel.patchCmsPages202609LandingPagesObjectIdUpdateQuery,
    body: 'Page',
    response: { 200: 'Page', default: t.Void() },
    detail: {
      tags: ['Landing pages'],
      summary: 'Update a landing page',
      description:
        'Sparse updates a single Landing Page object identified by the id in the path.\nYou only need to specify the column values that you are modifying.',
      operationId: 'patch-/cms/pages/2026-09/landing-pages/{objectId}_update',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/pages/2026-09/landing-pages/:objectId/draft', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsPages202609LandingPagesObjectIdDraftGetDraftByIdParams,
    response: { 200: 'Page', default: t.Void() },
    detail: {
      tags: ['Landing pages'],
      summary: 'Retrieve a landing page draft',
      description: 'Retrieve the full draft version of a landing page, specified by page ID.',
      operationId: 'get-/cms/pages/2026-09/landing-pages/{objectId}/draft_getDraftById',
      security: [{ oauth2: ['cms.pages.landing_pages.read'] }, { oauth2: ['content'] }],
    },
  })
  .patch('/cms/pages/2026-09/landing-pages/:objectId/draft', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsPages202609LandingPagesObjectIdDraftUpdateDraftParams,
    body: 'Page',
    response: { 200: 'Page', default: t.Void() },
    detail: {
      tags: ['Landing pages'],
      summary: 'Update the draft of a landing page',
      description:
        'Partially updates the draft version of a single landing page, specified by its ID. You only need to specify the column values that you are modifying.\n',
      operationId: 'patch-/cms/pages/2026-09/landing-pages/{objectId}/draft_updateDraft',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/:objectId/draft/push-live', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsPages202609LandingPagesObjectIdDraftPushLivePushLiveParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Landing pages'],
      summary: 'Push Landing Page draft edits live',
      description:
        'Take any changes from the draft version of the Landing Page and apply them to the live version.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/{objectId}/draft/push-live_pushLive',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/landing-pages/:objectId/draft/reset', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsPages202609LandingPagesObjectIdDraftResetResetDraftParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Landing pages'],
      summary: 'Reset a landing page draft',
      description: 'Discards any edits and resets the draft to match the live version.',
      operationId: 'post-/cms/pages/2026-09/landing-pages/{objectId}/draft/reset_resetDraft',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/pages/2026-09/landing-pages/:objectId/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsPages202609LandingPagesObjectIdRevisionsGetPreviousVersionsParams,
    query: CmsModel.getCmsPages202609LandingPagesObjectIdRevisionsGetPreviousVersionsQuery,
    response: { 200: 'CollectionResponseWithTotalPageVersion', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Retrieve all previous versions of a landing page',
      description: 'Retrieve all the previous versions of a landing page, specified by page ID.',
      operationId: 'get-/cms/pages/2026-09/landing-pages/{objectId}/revisions_getPreviousVersions',
      security: [{ oauth2: ['cms.pages.landing_pages.read'] }, { oauth2: ['content'] }],
    },
  })
  .get('/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      CmsModel.getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdGetPreviousVersionParams,
    response: { 200: 'PageVersion', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Retrieve a previous version of a landing page',
      description:
        'Retrieve a previous version of a landing page, specified by page ID and revision ID.',
      operationId:
        'get-/cms/pages/2026-09/landing-pages/{objectId}/revisions/{revisionId}_getPreviousVersion',
      security: [{ oauth2: ['cms.pages.landing_pages.read'] }, { oauth2: ['content'] }],
    },
  })
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId/restore',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreRestorePreviousVersionParams,
      response: { 200: 'Page', default: t.Void() },
      detail: {
        tags: ['Advanced'],
        summary: 'Restore a previous version of a landing page',
        description:
          'Restores a previous version of a landing page, specified by page ID and revision ID.',
        operationId:
          'post-/cms/pages/2026-09/landing-pages/{objectId}/revisions/{revisionId}/restore_restorePreviousVersion',
        security: [{ oauth2: ['content'] }],
      },
    },
  )
  .post(
    '/cms/pages/2026-09/landing-pages/:objectId/revisions/:revisionId/restore-to-draft',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraftRestorePreviousVersionToDraftParams,
      response: { 200: 'Page', default: t.Void() },
      detail: {
        tags: ['Advanced'],
        summary: 'Restore a previous version of a landing page',
        description: 'Specify a previous version of a landing page to set as the page draft.',
        operationId:
          'post-/cms/pages/2026-09/landing-pages/{objectId}/revisions/{revisionId}/restore-to-draft_restorePreviousVersionToDraft',
        security: [{ oauth2: ['content'] }],
      },
    },
  )
  .get('/cms/pages/2026-09/site-pages', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsPages202609SitePagesGetPageQuery,
    response: { 200: 'CollectionResponseWithTotalPageForwardPaging', default: t.Void() },
    detail: {
      tags: ['Website pages'],
      summary: 'Retrieve all website pages',
      description:
        'Retrieve all website pages. Supports paging and filtering. This method would be useful for an integration that examined these models and used an external service to suggest edits.',
      operationId: 'get-/cms/pages/2026-09/site-pages_getPage',
      security: [
        { oauth2: ['cms.pages.site_pages.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post('/cms/pages/2026-09/site-pages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Page',
    response: { 201: 'Page', default: t.Void() },
    detail: {
      tags: ['Website pages'],
      summary: 'Create a website page',
      description: 'Create a new website page.',
      operationId: 'post-/cms/pages/2026-09/site-pages_create',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/ab-test/create-variation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AbTestCreateRequestVNext',
    response: { 201: 'Page', default: t.Void() },
    detail: {
      tags: ['A/B tests'],
      summary: 'Create a new A/B test variation',
      description:
        'Create a new A/B test variation based on the information provided in the request body.\n',
      operationId:
        'post-/cms/pages/2026-09/site-pages/ab-test/create-variation_createABTestVariation',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/ab-test/end', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AbTestEndRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['A/B tests'],
      summary: 'End an active A/B test',
      description: 'End an active A/B test and designate a winner.',
      operationId: 'post-/cms/pages/2026-09/site-pages/ab-test/end_endActiveABTest',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/ab-test/rerun', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AbTestRerunRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['A/B tests'],
      summary: 'Rerun a previous A/B test',
      description: 'Rerun a previous A/B test.',
      operationId: 'post-/cms/pages/2026-09/site-pages/ab-test/rerun_rerunPreviousABTest',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/batch/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputString',
    response: { 204: t.Void(), 207: 'BatchResponsePageWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Delete website pages',
      description:
        'Delete a batch of website pages as specified in the request body. Note that this is not the same as the dashboard `archive` function. To perform a dashboard `archive` send an normal update with the `archivedInDashboard` field set to `true`.',
      operationId: 'post-/cms/pages/2026-09/site-pages/batch/archive_archiveBatch',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/batch/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputPage',
    response: { 201: 'BatchResponsePage', 207: 'BatchResponsePageWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Create website pages',
      description: 'Create a batch of website pages as specified in the request body.',
      operationId: 'post-/cms/pages/2026-09/site-pages/batch/create_createBatch',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsPages202609SitePagesBatchReadReadBatchQuery,
    body: 'BatchInputString',
    response: { 200: 'BatchResponsePage', 207: 'BatchResponsePageWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve website pages',
      description: 'Retrieve a batch of website pages as specified in the request body.',
      operationId: 'post-/cms/pages/2026-09/site-pages/batch/read_readBatch',
      security: [
        { oauth2: ['cms.pages.site_pages.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post('/cms/pages/2026-09/site-pages/batch/update', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsPages202609SitePagesBatchUpdateUpdateBatchQuery,
    body: 'BatchInputJsonNode',
    response: { 200: 'BatchResponsePage', 207: 'BatchResponsePageWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Update website pages',
      description: 'Update a batch of website pages as specified in the request body.',
      operationId: 'post-/cms/pages/2026-09/site-pages/batch/update_updateBatch',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/clone', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentCloneRequestVNext',
    response: { 200: 'Page', default: t.Void() },
    detail: {
      tags: ['Website pages'],
      summary: 'Clone a website page',
      description: 'Create a copy of an existing website page.',
      operationId: 'post-/cms/pages/2026-09/site-pages/clone_clone',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/multi-language/attach-to-lang-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttachToLangPrimaryRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Add a website page to a multi-language group',
      description: 'Attach a site page to a multi-language group.',
      operationId:
        'post-/cms/pages/2026-09/site-pages/multi-language/attach-to-lang-group_attachToLangGroup',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post(
    '/cms/pages/2026-09/site-pages/multi-language/create-language-variation',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'ContentLanguageCloneRequestVNext',
      response: { 200: 'Page', default: t.Void() },
      detail: {
        tags: ['Multi-language'],
        summary: 'Create a new language variation',
        description:
          'Create a new language variation from an existing website page. The variation will be a copy of the draft state of the source page. To preview the content, you can [retrieve the draft of the source website page](/api-reference/latest/cms/pages/website-pages/drafts/get-website-page-draft).',
        operationId:
          'post-/cms/pages/2026-09/site-pages/multi-language/create-language-variation_createLangVariation',
        security: [{ oauth2: ['content'] }],
      },
    },
  )
  .post('/cms/pages/2026-09/site-pages/multi-language/detach-from-lang-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DetachFromLangGroupRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Remove a website page from a multi-language group',
      description: 'Detach a website page from a multi-language group.',
      operationId:
        'post-/cms/pages/2026-09/site-pages/multi-language/detach-from-lang-group_detachFromLangGroup',
      security: [{ oauth2: ['content'] }],
    },
  })
  .put('/cms/pages/2026-09/site-pages/multi-language/set-new-lang-primary', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetNewLanguagePrimaryRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Set a new primary language',
      description: 'Set a site page as the primary language of a multi-language group.',
      operationId:
        'put-/cms/pages/2026-09/site-pages/multi-language/set-new-lang-primary_setLangPrimary',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/multi-language/update-languages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateLanguagesRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Update languages of multi-language group',
      description: 'Explicitly set new languages for each site page in a multi-language group.',
      operationId: 'post-/cms/pages/2026-09/site-pages/multi-language/update-languages_updateLangs',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/schedule', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentScheduleRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Website pages'],
      summary: 'Schedule a website page to be published',
      description: 'Schedule a website page to published at a future time.',
      operationId: 'post-/cms/pages/2026-09/site-pages/schedule_schedule',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .get('/cms/pages/2026-09/site-pages/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsPages202609SitePagesObjectIdGetByIdParams,
    query: CmsModel.getCmsPages202609SitePagesObjectIdGetByIdQuery,
    response: { 200: 'Page', default: t.Void() },
    detail: {
      tags: ['Website pages'],
      summary: 'Retrieve a website page',
      description: 'Retrieve a website page by its ID.',
      operationId: 'get-/cms/pages/2026-09/site-pages/{objectId}_getById',
      security: [
        { oauth2: ['cms.pages.site_pages.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .delete('/cms/pages/2026-09/site-pages/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.deleteCmsPages202609SitePagesObjectIdArchiveParams,
    query: CmsModel.deleteCmsPages202609SitePagesObjectIdArchiveQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Website pages'],
      summary: 'Delete a website page',
      description: 'Delete a website page, specified by its ID.',
      operationId: 'delete-/cms/pages/2026-09/site-pages/{objectId}_archive',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .patch('/cms/pages/2026-09/site-pages/:objectId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsPages202609SitePagesObjectIdUpdateParams,
    query: CmsModel.patchCmsPages202609SitePagesObjectIdUpdateQuery,
    body: 'Page',
    response: { 200: 'Page', default: t.Void() },
    detail: {
      tags: ['Website pages'],
      summary: 'Update a website page',
      description:
        'Partially updates a single website page, specified by its ID. You only need to specify the column values that you are modifying.\n',
      operationId: 'patch-/cms/pages/2026-09/site-pages/{objectId}_update',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .get('/cms/pages/2026-09/site-pages/:objectId/draft', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsPages202609SitePagesObjectIdDraftGetDraftByIdParams,
    response: { 200: 'Page', default: t.Void() },
    detail: {
      tags: ['Website pages'],
      summary: 'Retrieve a website page draft',
      description: 'Retrieve the full draft version of a website page, specified by its ID.',
      operationId: 'get-/cms/pages/2026-09/site-pages/{objectId}/draft_getDraftById',
      security: [
        { oauth2: ['cms.pages.site_pages.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .patch('/cms/pages/2026-09/site-pages/:objectId/draft', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsPages202609SitePagesObjectIdDraftUpdateDraftParams,
    body: 'Page',
    response: { 200: 'Page', default: t.Void() },
    detail: {
      tags: ['Website pages'],
      summary: 'Update a website page draft',
      description:
        "Partially update the draft version of a website page, specified by page ID. You only need to specify the values for the details that you're modifying.",
      operationId: 'patch-/cms/pages/2026-09/site-pages/{objectId}/draft_updateDraft',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/:objectId/draft/push-live', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsPages202609SitePagesObjectIdDraftPushLivePushLiveParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Website pages'],
      summary: 'Publish website page draft',
      description:
        'Take any changes from the draft version of the website page and apply them to the live version.',
      operationId: 'post-/cms/pages/2026-09/site-pages/{objectId}/draft/push-live_pushLive',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/pages/2026-09/site-pages/:objectId/draft/reset', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsPages202609SitePagesObjectIdDraftResetResetDraftParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Reset the draft of a website page',
      description: 'Discards any edits and resets the draft to match the live version.',
      operationId: 'post-/cms/pages/2026-09/site-pages/{objectId}/draft/reset_resetDraft',
      security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
    },
  })
  .get('/cms/pages/2026-09/site-pages/:objectId/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsPages202609SitePagesObjectIdRevisionsGetPreviousVersionsParams,
    query: CmsModel.getCmsPages202609SitePagesObjectIdRevisionsGetPreviousVersionsQuery,
    response: { 200: 'CollectionResponseWithTotalPageVersion', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve all previous versions of a website page',
      description: 'Retrieves all the previous versions of a website page, specified by page ID.',
      operationId: 'get-/cms/pages/2026-09/site-pages/{objectId}/revisions_getPreviousVersions',
      security: [
        { oauth2: ['cms.pages.site_pages.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .get('/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsPages202609SitePagesObjectIdRevisionsRevisionIdGetPreviousVersionParams,
    response: { 200: 'PageVersion', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve a previous version of a website page',
      description: 'Retrieve a previous version of a website page by the revision ID.',
      operationId:
        'get-/cms/pages/2026-09/site-pages/{objectId}/revisions/{revisionId}_getPreviousVersion',
      security: [
        { oauth2: ['cms.pages.site_pages.read'] },
        { oauth2: ['marketplace_validation'] },
        { oauth2: ['content'] },
      ],
    },
  })
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId/restore',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreRestorePreviousVersionParams,
      response: { 200: 'Page', default: t.Void() },
      detail: {
        tags: ['Advanced'],
        summary: 'Restore a previous version of a website page',
        description:
          'Restores a website page to a previous version, specified by page ID and version ID.',
        operationId:
          'post-/cms/pages/2026-09/site-pages/{objectId}/revisions/{revisionId}/restore_restorePreviousVersion',
        security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
      },
    },
  )
  .post(
    '/cms/pages/2026-09/site-pages/:objectId/revisions/:revisionId/restore-to-draft',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraftRestorePreviousVersionToDraftParams,
      response: { 200: 'Page', default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Restore a previous draft of a website page',
        description:
          'Takes a specified version of a website page and sets it as the new draft version of the page.',
        operationId:
          'post-/cms/pages/2026-09/site-pages/{objectId}/revisions/{revisionId}/restore-to-draft_restorePreviousVersionToDraft',
        security: [{ oauth2: ['marketplace_validation'] }, { oauth2: ['content'] }],
      },
    },
  )
