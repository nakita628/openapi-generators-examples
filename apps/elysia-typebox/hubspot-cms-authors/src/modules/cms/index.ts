import { Elysia, t } from 'elysia'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BatchInputBlogAuthorSchema,
  BatchInputJsonNodeSchema,
  BatchInputStringSchema,
  BatchResponseBlogAuthorSchema,
  BatchResponseBlogAuthorWithErrorsSchema,
  BlogAuthorSchema,
  BlogAuthorCloneRequestVNextSchema,
  CollectionResponseWithTotalBlogAuthorForwardPagingSchema,
  DetachFromLangGroupRequestVNextSchema,
  ErrorDetailSchema,
  ForwardPagingSchema,
  NextPageSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  StandardErrorSchema,
  UpdateLanguagesRequestVNextSchema,
} from '../../components/schemas'
import { CmsModel } from './model'

export const cms = new Elysia()
  .model({
    AttachToLangPrimaryRequestVNext: AttachToLangPrimaryRequestVNextSchema,
    BatchInputBlogAuthor: BatchInputBlogAuthorSchema,
    BatchInputJsonNode: BatchInputJsonNodeSchema,
    BatchInputString: BatchInputStringSchema,
    BatchResponseBlogAuthor: BatchResponseBlogAuthorSchema,
    BatchResponseBlogAuthorWithErrors: BatchResponseBlogAuthorWithErrorsSchema,
    BlogAuthor: BlogAuthorSchema,
    BlogAuthorCloneRequestVNext: BlogAuthorCloneRequestVNextSchema,
    CollectionResponseWithTotalBlogAuthorForwardPaging:
      CollectionResponseWithTotalBlogAuthorForwardPagingSchema,
    DetachFromLangGroupRequestVNext: DetachFromLangGroupRequestVNextSchema,
    ErrorDetail: ErrorDetailSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
    SetNewLanguagePrimaryRequestVNext: SetNewLanguagePrimaryRequestVNextSchema,
    StandardError: StandardErrorSchema,
    UpdateLanguagesRequestVNext: UpdateLanguagesRequestVNextSchema,
  })
  .get('/cms/blogs/2026-09/authors', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogs202609AuthorsGetPageQuery,
    response: { 200: 'CollectionResponseWithTotalBlogAuthorForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get all Blog Authors',
      description:
        'Get the list of blog authors. Supports paging and filtering. This method would be useful for an integration that examined these models and used an external service to suggest edits.\n',
      operationId: 'get-/cms/blogs/2026-09/authors_getPage',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/authors', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BlogAuthor',
    response: { 201: 'BlogAuthor', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create a new Blog Author',
      description: 'Create a new Blog Author.',
      operationId: 'post-/cms/blogs/2026-09/authors_create',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/authors/batch/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputString',
    response: { 204: t.Void(), 207: 'BatchResponseBlogAuthorWithErrors', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Delete a batch of Blog Authors',
      description: 'Delete the Blog Author objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/authors/batch/archive_archiveBatch',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/authors/batch/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputBlogAuthor',
    response: {
      201: 'BatchResponseBlogAuthor',
      207: 'BatchResponseBlogAuthorWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Create a batch of Blog Authors',
      description: 'Create the Blog Author objects detailed in the request body.',
      operationId: 'post-/cms/blogs/2026-09/authors/batch/create_createBatch',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/authors/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsBlogs202609AuthorsBatchReadReadBatchQuery,
    body: 'BatchInputString',
    response: {
      200: 'BatchResponseBlogAuthor',
      207: 'BatchResponseBlogAuthorWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve a batch of Blog Authors',
      description: 'Retrieve the Blog Author objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/authors/batch/read_readBatch',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/authors/batch/update', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CmsModel.postCmsBlogs202609AuthorsBatchUpdateUpdateBatchQuery,
    body: 'BatchInputJsonNode',
    response: {
      200: 'BatchResponseBlogAuthor',
      207: 'BatchResponseBlogAuthorWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Update a batch of Blog Authors',
      description: 'Update the Blog Author objects identified in the request body.',
      operationId: 'post-/cms/blogs/2026-09/authors/batch/update_updateBatch',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/authors/multi-language/attach-to-lang-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttachToLangPrimaryRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Attach a Blog Author to a multi-language group',
      description: 'Attach a Blog Author to a multi-language group.',
      operationId:
        'post-/cms/blogs/2026-09/authors/multi-language/attach-to-lang-group_attachToLangGroup',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/authors/multi-language/create-language-variation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BlogAuthorCloneRequestVNext',
    response: { 200: 'BlogAuthor', default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Create a new language variation',
      description: 'Create a new language variation from an existing Blog Author.',
      operationId:
        'post-/cms/blogs/2026-09/authors/multi-language/create-language-variation_createLangVariation',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/authors/multi-language/detach-from-lang-group', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DetachFromLangGroupRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Detach a Blog Author from a multi-language group',
      description: 'Detach a Blog Author from a multi-language group.',
      operationId:
        'post-/cms/blogs/2026-09/authors/multi-language/detach-from-lang-group_detachFromLangGroup',
      security: [{ oauth2: ['content'] }],
    },
  })
  .put('/cms/blogs/2026-09/authors/multi-language/set-new-lang-primary', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetNewLanguagePrimaryRequestVNext',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Set a new primary language',
      description: 'Set a Blog Author as the primary language of a multi-language group.',
      operationId:
        'put-/cms/blogs/2026-09/authors/multi-language/set-new-lang-primary_setLangPrimary',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post('/cms/blogs/2026-09/authors/multi-language/update-languages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateLanguagesRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Update languages of multi-language group',
      description: 'Explicitly set new languages for each Blog Author in a multi-language group.',
      operationId: 'post-/cms/blogs/2026-09/authors/multi-language/update-languages_updateLangs',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/blogs/2026-09/authors/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsBlogs202609AuthorsObjectIdGetByIdParams,
    query: CmsModel.getCmsBlogs202609AuthorsObjectIdGetByIdQuery,
    response: { 200: 'BlogAuthor', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve a Blog Author',
      description: 'Retrieve the Blog Author object identified by the id in the path.',
      operationId: 'get-/cms/blogs/2026-09/authors/{objectId}_getById',
      security: [{ oauth2: ['cms.blogs.blog_posts.read'] }, { oauth2: ['content'] }],
    },
  })
  .delete('/cms/blogs/2026-09/authors/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.deleteCmsBlogs202609AuthorsObjectIdArchiveParams,
    query: CmsModel.deleteCmsBlogs202609AuthorsObjectIdArchiveQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete a Blog Author',
      description: 'Delete the Blog Author object identified by the id in the path.',
      operationId: 'delete-/cms/blogs/2026-09/authors/{objectId}_archive',
      security: [{ oauth2: ['content'] }],
    },
  })
  .patch('/cms/blogs/2026-09/authors/:objectId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CmsModel.patchCmsBlogs202609AuthorsObjectIdUpdateParams,
    query: CmsModel.patchCmsBlogs202609AuthorsObjectIdUpdateQuery,
    body: 'BlogAuthor',
    response: { 200: 'BlogAuthor', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update a Blog Author',
      description:
        'Sparse updates a single Blog Author object identified by the id in the path.\nAll the column values need not be specified. Only the that need to be modified can be specified.\n',
      operationId: 'patch-/cms/blogs/2026-09/authors/{objectId}_update',
      security: [{ oauth2: ['content'] }],
    },
  })
