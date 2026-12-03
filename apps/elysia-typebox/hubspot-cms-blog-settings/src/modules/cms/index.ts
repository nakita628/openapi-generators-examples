import { Elysia, t } from 'elysia'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BlogSchema,
  BlogLanguageCloneRequestVNextSchema,
  BlogVersionSchema,
  CollectionResponseWithTotalBlogSchema,
  CollectionResponseWithTotalBlogVersionSchema,
  DetachFromLangGroupRequestVNextSchema,
  NextPageSchema,
  PagingSchema,
  PreviousPageSchema,
  PublicAccessRuleSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  UpdateLanguagesRequestVNextSchema,
  VersionBlogSchema,
  VersionUserSchema,
} from '../../components/schemas'
import { CmsModel } from './model'

export const cms = new Elysia()
  .model({
    AttachToLangPrimaryRequestVNext: AttachToLangPrimaryRequestVNextSchema,
    Blog: BlogSchema,
    BlogLanguageCloneRequestVNext: BlogLanguageCloneRequestVNextSchema,
    BlogVersion: BlogVersionSchema,
    CollectionResponseWithTotalBlog: CollectionResponseWithTotalBlogSchema,
    CollectionResponseWithTotalBlogVersion: CollectionResponseWithTotalBlogVersionSchema,
    DetachFromLangGroupRequestVNext: DetachFromLangGroupRequestVNextSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
    PublicAccessRule: PublicAccessRuleSchema,
    SetNewLanguagePrimaryRequestVNext: SetNewLanguagePrimaryRequestVNextSchema,
    UpdateLanguagesRequestVNext: UpdateLanguagesRequestVNextSchema,
    VersionBlog: VersionBlogSchema,
    VersionUser: VersionUserSchema,
  })
  .get('/cms/blog-settings/2026-09/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: CmsModel.getCmsBlogSettings202609SettingsQuery,
    response: { 200: 'CollectionResponseWithTotalBlog', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve all blogs',
      description:
        'Get the list of blogs. Results can be limited and filtered by creation or updated date.',
      operationId: 'get-/cms/blog-settings/2026-09/settings',
      security: [{ oauth2: ['content'] }],
    },
  })
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'AttachToLangPrimaryRequestVNext',
      response: { default: t.Void() },
      detail: {
        tags: ['Multi-language'],
        summary: 'Add a blog to a multi-language group',
        description: 'Attach a blog to a multi-language group.',
        operationId: 'post-/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
        security: [{ oauth2: ['content'] }],
      },
    },
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/create-language-variation',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'BlogLanguageCloneRequestVNext',
      response: { 200: 'Blog', default: t.Void() },
      detail: {
        tags: ['Multi-language'],
        summary: 'Create a language variation from an existing blog',
        description: 'Create a new language variation from an existing blog.',
        operationId:
          'post-/cms/blog-settings/2026-09/settings/multi-language/create-language-variation',
        security: [{ oauth2: ['content'] }],
      },
    },
  )
  .post(
    '/cms/blog-settings/2026-09/settings/multi-language/detach-from-lang-group',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'DetachFromLangGroupRequestVNext',
      response: { default: t.Void() },
      detail: {
        tags: ['Multi-language'],
        summary: 'Remove a blog from a multi-language group',
        description: 'Detaches a blog from a multi-language group.',
        operationId:
          'post-/cms/blog-settings/2026-09/settings/multi-language/detach-from-lang-group',
        security: [{ oauth2: ['content'] }],
      },
    },
  )
  .put(
    '/cms/blog-settings/2026-09/settings/multi-language/set-new-lang-primary',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'SetNewLanguagePrimaryRequestVNext',
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Multi-language'],
        summary: 'Set primary language to match a specific blog',
        description: 'Set a blog as the primary language of a multi-language group.',
        operationId: 'put-/cms/blog-settings/2026-09/settings/multi-language/set-new-lang-primary',
        security: [{ oauth2: ['content'] }],
      },
    },
  )
  .post('/cms/blog-settings/2026-09/settings/multi-language/update-languages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateLanguagesRequestVNext',
    response: { default: t.Void() },
    detail: {
      tags: ['Multi-language'],
      summary: 'Update blog languages',
      description: 'Explicitly set new languages for each blog in a multi-language group.',
      operationId: 'post-/cms/blog-settings/2026-09/settings/multi-language/update-languages',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/blog-settings/2026-09/settings/:blogId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsBlogSettings202609SettingsBlogIdParams,
    response: { 200: 'Blog', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve a blog',
      description: 'Retrieve a specific blog by its ID.',
      operationId: 'get-/cms/blog-settings/2026-09/settings/{blogId}',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/blog-settings/2026-09/settings/:blogId/revisions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsBlogSettings202609SettingsBlogIdRevisionsParams,
    query: CmsModel.getCmsBlogSettings202609SettingsBlogIdRevisionsQuery,
    response: { 200: 'CollectionResponseWithTotalBlogVersion', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Get all blog revisions',
      description:
        'Get the list of blog revisions. Results can be limited and filtered by creation or updated date.',
      operationId: 'get-/cms/blog-settings/2026-09/settings/{blogId}/revisions',
      security: [{ oauth2: ['content'] }],
    },
  })
  .get('/cms/blog-settings/2026-09/settings/:blogId/revisions/:revisionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CmsModel.getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdParams,
    response: { 200: 'BlogVersion', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Get a specific blog revision',
      description: 'Get a specific blog revision.',
      operationId: 'get-/cms/blog-settings/2026-09/settings/{blogId}/revisions/{revisionId}',
      security: [{ oauth2: ['content'] }],
    },
  })
