import { Elysia, t } from 'elysia'
import {
  ArticleSchema,
  ArticleCompleteSchema,
  ArticleConfidentialitySchema,
  ArticleEmbargoSchema,
  ArticleSearchSchema,
  ArticleVersionsSchema,
  ArticleWithProjectSchema,
  AuthorSchema,
  CategorySchema,
  CommonSearchSchema,
  CustomArticleFieldSchema,
  GroupEmbargoOptionsSchema,
  LicenseSchema,
  ProjectArticleSchema,
  PublicFileSchema,
  TimelineSchema,
  TimelineUpdateSchema,
} from '../../components/schemas'
import { ArticlesModel } from './model'

export const articles = new Elysia()
  .model({
    Article: ArticleSchema,
    ArticleComplete: ArticleCompleteSchema,
    ArticleConfidentiality: ArticleConfidentialitySchema,
    ArticleEmbargo: ArticleEmbargoSchema,
    ArticleSearch: ArticleSearchSchema,
    ArticleVersions: ArticleVersionsSchema,
    ArticleWithProject: ArticleWithProjectSchema,
    Author: AuthorSchema,
    Category: CategorySchema,
    CommonSearch: CommonSearchSchema,
    CustomArticleField: CustomArticleFieldSchema,
    GroupEmbargoOptions: GroupEmbargoOptionsSchema,
    License: LicenseSchema,
    ProjectArticle: ProjectArticleSchema,
    PublicFile: PublicFileSchema,
    Timeline: TimelineSchema,
    TimelineUpdate: TimelineUpdateSchema,
  })
  .get('/articles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ArticlesModel.articles_listQuery,
    headers: ArticlesModel.articles_listHeaders,
    response: {
      200: ArticlesModel.articles_listResponse200,
      400: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Public Articles',
      description: 'Returns a list of public articles',
      operationId: 'articles_list',
    },
  })
  .post('/articles/search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ArticlesModel.articles_searchHeaders,
    body: 'ArticleSearch',
    response: {
      200: ArticlesModel.articles_searchResponse200,
      400: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'Public Articles Search',
      description: 'Returns a list of public articles, filtered by the search parameters',
      operationId: 'articles_search',
    },
  })
  .get('/articles/:article_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.article_detailsParams,
    response: { 200: 'ArticleComplete', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'View article details',
      description: 'View an article',
      operationId: 'article_details',
    },
  })
  .get('/articles/:article_id/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.article_filesParams,
    response: {
      200: ArticlesModel.article_filesResponse200,
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'List article files',
      description: 'Files list for article',
      operationId: 'article_files',
    },
  })
  .get('/articles/:article_id/files/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.article_file_detailsParams,
    response: { 200: 'PublicFile', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Article file details',
      description: 'File by id',
      operationId: 'article_file_details',
    },
  })
  .get('/articles/:article_id/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.article_versionsParams,
    response: {
      200: ArticlesModel.article_versionsResponse200,
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['articles'],
      summary: 'List article versions',
      description: 'List public article versions',
      operationId: 'article_versions',
    },
  })
  .get('/articles/:article_id/versions/:v_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.article_version_detailsParams,
    response: { 200: 'ArticleComplete', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Article details for version',
      description: 'Article with specified version',
      operationId: 'article_version_details',
    },
  })
  .get('/articles/:article_id/versions/:v_number/confidentiality', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.article_version_confidentialityParams,
    response: { 200: 'ArticleConfidentiality', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Public Article Confidentiality for article version',
      description:
        'Confidentiality for article version. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      operationId: 'article_version_confidentiality',
    },
  })
  .get('/articles/:article_id/versions/:v_number/embargo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.article_version_embargoParams,
    response: { 200: 'ArticleEmbargo', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['articles'],
      summary: 'Public Article Embargo for article version',
      description: 'Embargo for article version',
      operationId: 'article_version_embargo',
    },
  })
