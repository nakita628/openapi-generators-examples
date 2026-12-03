import { Elysia, t } from 'elysia'
import {
  AngleSchema,
  AttachToLangPrimaryRequestVNextSchema,
  BackgroundImageSchema,
  BatchInputBlogPostSchema,
  BatchInputJsonNodeSchema,
  BatchInputStringSchema,
  BatchResponseBlogPostSchema,
  BatchResponseBlogPostWithErrorsSchema,
  BlogPostSchema,
  BlogPostLanguageCloneRequestVNextSchema,
  BlogPostVersionSchema,
  BreakpointStylesSchema,
  CollectionResponseWithTotalBlogPostForwardPagingSchema,
  CollectionResponseWithTotalBlogPostVersionSchema,
  ColorStopSchema,
  ContentCloneRequestVNextSchema,
  ContentLanguageVariationSchema,
  ContentScheduleRequestVNextSchema,
  CursorPagedResultBlogAuthorLongSchema,
  CursorPagedResultBlogPostLongSchema,
  CursorPagedResultTagLongSchema,
  DetachFromLangGroupRequestVNextSchema,
  ErrorDetailSchema,
  ForwardPagingSchema,
  GradientSchema,
  LayoutSectionSchema,
  MarginSchema,
  NextPageSchema,
  PaddingSchema,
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
  VersionBlogPostSchema,
  VersionUserSchema,
} from '../../components/schemas'
import { CmsModel } from './model'

export const cms = new Elysia()
  .model({
    Angle: AngleSchema,
    AttachToLangPrimaryRequestVNext: AttachToLangPrimaryRequestVNextSchema,
    BackgroundImage: BackgroundImageSchema,
    BatchInputBlogPost: BatchInputBlogPostSchema,
    BatchInputJsonNode: BatchInputJsonNodeSchema,
    BatchInputString: BatchInputStringSchema,
    BatchResponseBlogPost: BatchResponseBlogPostSchema,
    BatchResponseBlogPostWithErrors: BatchResponseBlogPostWithErrorsSchema,
    BlogPost: BlogPostSchema,
    BlogPostLanguageCloneRequestVNext: BlogPostLanguageCloneRequestVNextSchema,
    BlogPostVersion: BlogPostVersionSchema,
    BreakpointStyles: BreakpointStylesSchema,
    CollectionResponseWithTotalBlogPostForwardPaging:
      CollectionResponseWithTotalBlogPostForwardPagingSchema,
    CollectionResponseWithTotalBlogPostVersion: CollectionResponseWithTotalBlogPostVersionSchema,
    ColorStop: ColorStopSchema,
    ContentCloneRequestVNext: ContentCloneRequestVNextSchema,
    ContentLanguageVariation: ContentLanguageVariationSchema,
    ContentScheduleRequestVNext: ContentScheduleRequestVNextSchema,
    CursorPagedResultBlogAuthorLong: CursorPagedResultBlogAuthorLongSchema,
    CursorPagedResultBlogPostLong: CursorPagedResultBlogPostLongSchema,
    CursorPagedResultTagLong: CursorPagedResultTagLongSchema,
    DetachFromLangGroupRequestVNext: DetachFromLangGroupRequestVNextSchema,
    ErrorDetail: ErrorDetailSchema,
    ForwardPaging: ForwardPagingSchema,
    Gradient: GradientSchema,
    LayoutSection: LayoutSectionSchema,
    Margin: MarginSchema,
    NextPage: NextPageSchema,
    Padding: PaddingSchema,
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
    VersionBlogPost: VersionBlogPostSchema,
    VersionUser: VersionUserSchema,
  })
  .get('/cms/blogs/2026-09/authors/cursor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609AuthorsCursorCmsBlogsV3AuthorsCursorQuery,
    response: { 200: 'CursorPagedResultBlogAuthorLong', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List Authors',
      description:
        'Retrieve a list of blog authors using various query parameters to filter and sort the results. This endpoint supports pagination and can return archived authors if specified.',
      operationId: 'get-/cms/blogs/2026-09/authors/cursor_/cms/blogs/v3/authors/cursor',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/authors/cursor/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609AuthorsCursorQueryCmsBlogsV3AuthorsCursorQueryQuery,
    response: { 200: 'CursorPagedResultBlogAuthorLong', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Query authors',
      description:
        'Retrieve a list of blog authors with optional filters for creation and update timestamps. This endpoint supports pagination and sorting, allowing you to efficiently manage large datasets of authors.',
      operationId: 'get-/cms/blogs/2026-09/authors/cursor/query_/cms/blogs/v3/authors/cursor/query',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/posts', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609PostsGetPageQuery,
    response: { 200: 'CollectionResponseWithTotalBlogPostForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get all posts',
      description:
        'Retrieve all blog posts, with paging and filtering options. This method would be useful for an integration that ingests posts and suggests edits.',
      operationId: 'get-/cms/blogs/2026-09/posts_getPage',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BlogPost',
    response: { 201: 'BlogPost', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create a new post',
      description: 'Create a new blog post, specifying its content in the request body.',
      operationId: 'post-/cms/blogs/2026-09/posts_create',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/batch/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputString',
    response: { 204: t.Void(), 207: 'BatchResponseBlogPostWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Delete a batch of blog posts',
      description:
        'Delete a blog post by ID. \nNote: This is not the same as the in-app `archive` function. To perform a dashboard `archive` send an normal update with the `archivedInDashboard` field set to `true`.',
      operationId: 'post-/cms/blogs/2026-09/posts/batch/archive_archive',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/batch/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputBlogPost',
    response: {
      201: 'BatchResponseBlogPost',
      207: 'BatchResponseBlogPostWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Create a batch of blog posts',
      description: 'Create a batch of blog posts, specifying their content in the request body.',
      operationId: 'post-/cms/blogs/2026-09/posts/batch/create_create',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsBlogs202609PostsBatchReadReadQuery,
    body: 'BatchInputString',
    response: {
      200: 'BatchResponseBlogPost',
      207: 'BatchResponseBlogPostWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve a batch of Blog Posts',
      description: 'Retrieve a batch of blog posts by ID. identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/posts/batch/read_read',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/batch/update', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsBlogs202609PostsBatchUpdateUpdateQuery,
    body: 'BatchInputJsonNode',
    response: {
      200: 'BatchResponseBlogPost',
      207: 'BatchResponseBlogPostWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Update a batch of Blog Posts',
      description: 'Update a batch of blog posts.',
      operationId: 'post-/cms/blogs/2026-09/posts/batch/update_update',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/clone', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentCloneRequestVNext',
    response: { 200: 'BlogPost', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Clone a blog post',
      description: 'Clone a blog post, making a copy of it in a new blog post.',
      operationId: 'post-/cms/blogs/2026-09/posts/clone_clone',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/posts/cursor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609PostsCursorCmsBlogsV3PostsCursorQuery,
    response: { 200: 'CursorPagedResultBlogPostLong', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List posts',
      description:
        'Retrieve a list of blog posts with optional filtering and sorting capabilities. This endpoint supports pagination and allows you to specify date ranges for creation and update times, as well as sorting preferences. It is useful for obtaining an overview of blog posts, including archived ones if desired.',
      operationId: 'get-/cms/blogs/2026-09/posts/cursor_/cms/blogs/v3/posts/cursor',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/posts/cursor/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609PostsCursorQueryCmsBlogsV3PostsCursorQueryQuery,
    response: { 200: 'CursorPagedResultBlogPostLong', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Query Posts',
      description:
        'Retrieve blog posts from the HubSpot CMS using various query parameters to filter and sort the results. This endpoint supports pagination and allows you to specify date ranges for creation and updates, as well as sorting options. It is useful for fetching a list of posts with specific criteria, such as posts created after a certain date or posts that have been archived.',
      operationId: 'get-/cms/blogs/2026-09/posts/cursor/query_/cms/blogs/v3/posts/cursor/query',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/multi-language/attach-to-lang-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttachToLangPrimaryRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Attach post to a multi-language group',
      description:
        'Attach a blog post to a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content).',
      operationId:
        'post-/cms/blogs/2026-09/posts/multi-language/attach-to-lang-group_attachToLangGroup',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/multi-language/create-language-variation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BlogPostLanguageCloneRequestVNext',
    response: { 200: 'BlogPost', default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Create a language variation',
      description: 'Create a new language variation from an existing blog post',
      operationId:
        'post-/cms/blogs/2026-09/posts/multi-language/create-language-variation_createLangVariation',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/multi-language/detach-from-lang-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DetachFromLangGroupRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Detach post from a multi-language group',
      description:
        'Detach a blog post from a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content).',
      operationId:
        'post-/cms/blogs/2026-09/posts/multi-language/detach-from-lang-group_detachFromLangGroup',
      security: [{ oauth2: ['content'] }],
    },
  })
  .put('/cms/blogs/2026-09/posts/multi-language/set-new-lang-primary', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetNewLanguagePrimaryRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Set a new primary language',
      description:
        'Set the primary language of a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content) to the language of the provided post (specified as an ID in the request body)',
      operationId:
        'put-/cms/blogs/2026-09/posts/multi-language/set-new-lang-primary_setLangPrimary',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/multi-language/update-languages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateLanguagesRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Update languages of multi-language group',
      description:
        'Explicitly set new languages for each post in a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content).',
      operationId: 'post-/cms/blogs/2026-09/posts/multi-language/update-languages_updateLangs',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/schedule', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContentScheduleRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Schedule a post to be published',
      description: 'Schedule a blog post to be published at a specified time.',
      operationId: 'post-/cms/blogs/2026-09/posts/schedule_schedule',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/posts/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsBlogs202609PostsObjectIdGetByIdParams,
    query: CmsModel.getCmsBlogs202609PostsObjectIdGetByIdQuery,
    response: { 200: 'BlogPost', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve a blog post',
      description: 'Retrieve a blog post by the post ID.',
      operationId: 'get-/cms/blogs/2026-09/posts/{objectId}_getById',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .delete('/cms/blogs/2026-09/posts/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.deleteCmsBlogs202609PostsObjectIdArchiveParams,
    query: CmsModel.deleteCmsBlogs202609PostsObjectIdArchiveQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete a blog post',
      description: 'Delete a blog post by ID.',
      operationId: 'delete-/cms/blogs/2026-09/posts/{objectId}_archive',
      security: [{ oauth2: ['content'] }],
    },
  })
  .patch('/cms/blogs/2026-09/posts/:objectId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsBlogs202609PostsObjectIdUpdateParams,
    query: CmsModel.patchCmsBlogs202609PostsObjectIdUpdateQuery,
    body: 'BlogPost',
    response: { 200: 'BlogPost', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update a post',
      description:
        'Partially updates a single blog post by ID. You only need to specify the values that you want to update.',
      operationId: 'patch-/cms/blogs/2026-09/posts/{objectId}_update',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/posts/:objectId/draft', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsBlogs202609PostsObjectIdDraftGetDraftByIdParams,
    response: { 200: 'BlogPost', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve the full draft version of the Blog Post',
      description: 'Retrieve the full draft version of a blog post.',
      operationId: 'get-/cms/blogs/2026-09/posts/{objectId}/draft_getDraftById',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .patch('/cms/blogs/2026-09/posts/:objectId/draft', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsBlogs202609PostsObjectIdDraftUpdateDraftParams,
    body: 'BlogPost',
    response: { 200: 'BlogPost', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update the draft of a post',
      description:
        'Partially updates the draft version of a single blog post by ID. You only need to specify the values that you want to update.',
      operationId: 'patch-/cms/blogs/2026-09/posts/{objectId}/draft_updateDraft',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/:objectId/draft/push-live', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsBlogs202609PostsObjectIdDraftPushLivePushLiveParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Publish blog post draft',
      description:
        'Publish the draft version of the blog post, sending its content to the live page.',
      operationId: 'post-/cms/blogs/2026-09/posts/{objectId}/draft/push-live_pushLive',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/:objectId/draft/reset', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.postCmsBlogs202609PostsObjectIdDraftResetResetDraftParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Reset post draft to the live version',
      description:
        'Discard all drafted content, resetting the draft to contain the content in the currently published version.',
      operationId: 'post-/cms/blogs/2026-09/posts/{objectId}/draft/reset_resetDraft',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/posts/:objectId/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsBlogs202609PostsObjectIdRevisionsGetPreviousVersionsParams,
    query: CmsModel.getCmsBlogs202609PostsObjectIdRevisionsGetPreviousVersionsQuery,
    response: { 200: 'CollectionResponseWithTotalBlogPostVersion', default: t.Void() },
    detail: {
      tags: ['Revisions'],
      summary: 'Retrieves all previous versions of a post',
      description: 'Retrieve all the previous versions of a blog post.',
      operationId: 'get-/cms/blogs/2026-09/posts/{objectId}/revisions_getPreviousVersions',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/posts/:objectId/revisions/:revisionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsBlogs202609PostsObjectIdRevisionsRevisionIdGetPreviousVersionParams,
    response: { 200: 'BlogPostVersion', default: t.Void() },
    detail: {
      tags: ['Revisions'],
      summary: 'Retrieve a previous version of a blog post',
      description: 'Retrieve a previous version of a blog post.',
      operationId:
        'get-/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}_getPreviousVersion',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/posts/:objectId/revisions/:revisionId/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      CmsModel.postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreRestorePreviousVersionParams,
    response: { 200: 'BlogPost', default: t.Void() },
    detail: {
      tags: ['Revisions'],
      summary: 'Restore a previous version',
      description: 'Restores a blog post to one of its previous versions.',
      operationId:
        'post-/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}/restore_restorePreviousVersion',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post(
    '/cms/blogs/2026-09/posts/:objectId/revisions/:revisionId/restore-to-draft',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CmsModel.postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraftRestorePreviousVersionToDraftParams,
      response: { 200: 'BlogPost', default: t.Void() },
      detail: {
        tags: ['Revisions'],
        summary: 'Restore a draft to a previous version',
        description:
          'Takes a specified version of a blog post, sets it as the new draft version of the blog post.',
        operationId:
          'post-/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}/restore-to-draft_restorePreviousVersionToDraft',
        security: [{ oauth2: ['content'] }],
      },
    },
  )
  .get('/cms/blogs/2026-09/tags/cursor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609TagsCursorCmsBlogsV3TagsCursorQuery,
    response: { 200: 'CursorPagedResultTagLong', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List tags',
      description:
        'Retrieve a list of blog tags from your HubSpot account. This endpoint supports pagination and filtering based on creation and update timestamps. It is useful for managing and organizing your blog content by tags.',
      operationId: 'get-/cms/blogs/2026-09/tags/cursor_/cms/blogs/v3/tags/cursor',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/tags/cursor/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609TagsCursorQueryCmsBlogsV3TagsCursorQueryQuery,
    response: { 200: 'CursorPagedResultTagLong', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Query Tags',
      description:
        'Retrieve a list of blog tags using various filters and sorting options. This endpoint supports pagination and allows you to filter tags based on creation and update timestamps. It is useful for managing and organizing blog content by tags.',
      operationId: 'get-/cms/blogs/2026-09/tags/cursor/query_/cms/blogs/v3/tags/cursor/query',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
