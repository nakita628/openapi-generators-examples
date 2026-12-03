import { Elysia, t } from 'elysia'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BatchInputJsonNodeSchema,
  BatchInputStringSchema,
  BatchInputTagSchema,
  BatchResponseTagSchema,
  BatchResponseTagWithErrorsSchema,
  CollectionResponseWithTotalTagForwardPagingSchema,
  CursorPagedResultBlogAuthorLongSchema,
  CursorPagedResultBlogPostLongSchema,
  CursorPagedResultTagLongSchema,
  DetachFromLangGroupRequestVNextSchema,
  ErrorDetailSchema,
  ForwardPagingSchema,
  NextPageSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  StandardErrorSchema,
  TagSchema,
  TagCloneRequestVNextSchema,
  UpdateLanguagesRequestVNextSchema,
} from '../../components/schemas'
import { CmsModel } from './model'

export const cms = new Elysia()
  .model({
    AttachToLangPrimaryRequestVNext: AttachToLangPrimaryRequestVNextSchema,
    BatchInputJsonNode: BatchInputJsonNodeSchema,
    BatchInputString: BatchInputStringSchema,
    BatchInputTag: BatchInputTagSchema,
    BatchResponseTag: BatchResponseTagSchema,
    BatchResponseTagWithErrors: BatchResponseTagWithErrorsSchema,
    CollectionResponseWithTotalTagForwardPaging: CollectionResponseWithTotalTagForwardPagingSchema,
    CursorPagedResultBlogAuthorLong: CursorPagedResultBlogAuthorLongSchema,
    CursorPagedResultBlogPostLong: CursorPagedResultBlogPostLongSchema,
    CursorPagedResultTagLong: CursorPagedResultTagLongSchema,
    DetachFromLangGroupRequestVNext: DetachFromLangGroupRequestVNextSchema,
    ErrorDetail: ErrorDetailSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
    SetNewLanguagePrimaryRequestVNext: SetNewLanguagePrimaryRequestVNextSchema,
    StandardError: StandardErrorSchema,
    Tag: TagSchema,
    TagCloneRequestVNext: TagCloneRequestVNextSchema,
    UpdateLanguagesRequestVNext: UpdateLanguagesRequestVNextSchema,
  })
  .get('/cms/blogs/2026-09/authors/cursor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609AuthorsCursorCmsBlogsV3AuthorsCursorQuery,
    response: { 200: 'CursorPagedResultBlogAuthorLong', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List Authors',
      description:
        'Retrieve a list of blog authors using cursor-based pagination. This endpoint allows filtering by creation and update timestamps, sorting, and limiting the number of results per page. It is useful for managing and displaying blog authors in a paginated format.',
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
        'Retrieve a list of blog authors using various filters and sorting options. This endpoint supports pagination and allows filtering by creation and update timestamps. It is useful for fetching specific authors based on their creation or update dates, or for retrieving archived authors.',
      operationId: 'get-/cms/blogs/2026-09/authors/cursor/query_/cms/blogs/v3/authors/cursor/query',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/posts/cursor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609PostsCursorCmsBlogsV3PostsCursorQuery,
    response: { 200: 'CursorPagedResultBlogPostLong', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List posts',
      description:
        'Retrieve a list of blog posts using cursor-based pagination. This endpoint allows filtering by creation and update timestamps, sorting, and limiting the number of results per page. It is useful for fetching large sets of blog posts efficiently.',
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
        'Retrieve a list of blog posts using various filters and sorting options. This endpoint supports pagination and allows you to filter posts based on creation or update times, sort them, and specify properties to include in the response. It can also include archived posts if specified.',
      operationId: 'get-/cms/blogs/2026-09/posts/cursor/query_/cms/blogs/v3/posts/cursor/query',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609TagsGetPageQuery,
    response: { 200: 'CollectionResponseWithTotalTagForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get all Blog Tags',
      description:
        'Get the list of blog tags. Supports paging and filtering. This method would be useful for an integration that examined these models and used an external service to suggest edits.\n',
      operationId: 'get-/cms/blogs/2026-09/tags_getPage',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Tag',
    response: { 201: 'Tag', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create a new Blog Tag',
      description: 'Create a new Blog Tag.',
      operationId: 'post-/cms/blogs/2026-09/tags_create',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/tags/batch/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputString',
    response: { 204: t.Void(), 207: 'BatchResponseTagWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Delete a batch of Blog Tags',
      description: 'Delete the Blog Tag objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/tags/batch/archive_archiveBatch',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/tags/batch/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputTag',
    response: { 201: 'BatchResponseTag', 207: 'BatchResponseTagWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Create a batch of Blog Tags',
      description: 'Create the Blog Tag objects detailed in the request body.',
      operationId: 'post-/cms/blogs/2026-09/tags/batch/create_createBatch',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/tags/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsBlogs202609TagsBatchReadReadBatchQuery,
    body: 'BatchInputString',
    response: { 200: 'BatchResponseTag', 207: 'BatchResponseTagWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve a batch of Blog Tags',
      description: 'Retrieve the Blog Tag objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/tags/batch/read_readBatch',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/tags/batch/update', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsBlogs202609TagsBatchUpdateUpdateBatchQuery,
    body: 'BatchInputJsonNode',
    response: { 200: 'BatchResponseTag', 207: 'BatchResponseTagWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Update a batch of Blog Tags',
      description: 'Update the Blog Tag objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/tags/batch/update_updateBatch',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/tags/cursor', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609TagsCursorCmsBlogsV3TagsCursorQuery,
    response: { 200: 'CursorPagedResultTagLong', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List Tags',
      description:
        'Retrieve a list of blog tags from your HubSpot account. This endpoint supports filtering by creation and update timestamps, sorting, and pagination. It is useful for managing and organizing tags associated with blog posts.',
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
        'Retrieve a list of blog tags with various filtering and sorting options. This endpoint supports pagination and can return archived tags if specified. Use this endpoint to manage and organize your blog tags effectively.',
      operationId: 'get-/cms/blogs/2026-09/tags/cursor/query_/cms/blogs/v3/tags/cursor/query',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/tags/multi-language/attach-to-lang-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttachToLangPrimaryRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Attach a Blog Tag to a multi-language group',
      description: 'Attach a Blog Tag to a multi-language group.',
      operationId:
        'post-/cms/blogs/2026-09/tags/multi-language/attach-to-lang-group_attachToLangGroup',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/tags/multi-language/create-language-variation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagCloneRequestVNext',
    response: { 200: 'Tag', default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Create a new language variation',
      description: 'Create a new language variation from an existing Blog Tag',
      operationId:
        'post-/cms/blogs/2026-09/tags/multi-language/create-language-variation_createLangVariation',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/tags/multi-language/detach-from-lang-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DetachFromLangGroupRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Detach a Blog Tag from a multi-language group',
      description: 'Detach a Blog Tag from a multi-language group.',
      operationId:
        'post-/cms/blogs/2026-09/tags/multi-language/detach-from-lang-group_detachFromLangGroup',
      security: [{ oauth2: ['content'] }],
    },
  })
  .put('/cms/blogs/2026-09/tags/multi-language/set-new-lang-primary', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetNewLanguagePrimaryRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Set a new primary language',
      description: 'Set a Blog Tag as the primary language of a multi-language group.',
      operationId: 'put-/cms/blogs/2026-09/tags/multi-language/set-new-lang-primary_setLangPrimary',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/tags/multi-language/update-languages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateLanguagesRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Update languages of multi-language group',
      description: 'Explicitly set new languages for each Blog Tag in a multi-language group.',
      operationId: 'post-/cms/blogs/2026-09/tags/multi-language/update-languages_updateLangs',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/tags/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsBlogs202609TagsObjectIdGetByIdParams,
    query: CmsModel.getCmsBlogs202609TagsObjectIdGetByIdQuery,
    response: { 200: 'Tag', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve a Blog Tag',
      description: 'Retrieve the Blog Tag object identified by the id in the path.',
      operationId: 'get-/cms/blogs/2026-09/tags/{objectId}_getById',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .delete('/cms/blogs/2026-09/tags/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.deleteCmsBlogs202609TagsObjectIdArchiveParams,
    query: CmsModel.deleteCmsBlogs202609TagsObjectIdArchiveQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete a Blog Tag',
      description: 'Delete the Blog Tag object identified by the id in the path.',
      operationId: 'delete-/cms/blogs/2026-09/tags/{objectId}_archive',
      security: [{ oauth2: ['content'] }],
    },
  })
  .patch('/cms/blogs/2026-09/tags/:objectId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsBlogs202609TagsObjectIdUpdateParams,
    query: CmsModel.patchCmsBlogs202609TagsObjectIdUpdateQuery,
    body: 'Tag',
    response: { 200: 'Tag', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update a Blog Tag',
      description:
        'Sparse updates a single Blog Tag object identified by the id in the path.\nAll the column values need not be specified. Only the that need to be modified can be specified.\n',
      operationId: 'patch-/cms/blogs/2026-09/tags/{objectId}_update',
      security: [{ oauth2: ['content'] }],
    },
  })
