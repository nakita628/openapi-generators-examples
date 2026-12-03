import { Elysia } from 'elysia'
import {
  CreateInternalArticleRequestSchema,
  DeletedInternalArticleObjectSchema,
  ErrorSchema,
  InternalArticleSchema,
  InternalArticleListSchema,
  InternalArticleListItemSchema,
  InternalArticleSearchResponseSchema,
  PagesLinkSchema,
  ReferenceSchema,
  TagSchema,
  TagsSchema,
  UpdateInternalArticleRequestSchema,
} from '../../components/schemas'
import { InternalArticlesModel } from './model'

export const internalArticles = new Elysia()
  .model({
    CreateInternalArticleRequest: CreateInternalArticleRequestSchema,
    DeletedInternalArticleObject: DeletedInternalArticleObjectSchema,
    Error: ErrorSchema,
    InternalArticle: InternalArticleSchema,
    InternalArticleList: InternalArticleListSchema,
    InternalArticleListItem: InternalArticleListItemSchema,
    InternalArticleSearchResponse: InternalArticleSearchResponseSchema,
    PagesLink: PagesLinkSchema,
    Reference: ReferenceSchema,
    Tag: TagSchema,
    Tags: TagsSchema,
    UpdateInternalArticleRequest: UpdateInternalArticleRequestSchema,
  })
  .get('/internal_articles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: InternalArticlesModel.listInternalArticlesQuery,
    headers: InternalArticlesModel.listInternalArticlesHeaders,
    response: { 200: 'InternalArticleList', 401: 'Error' },
    detail: {
      tags: ['Internal Articles'],
      summary: 'List all articles',
      description:
        'You can fetch a list of all internal articles by making a GET request to `https://api.intercom.io/internal_articles`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      operationId: 'listInternalArticles',
    },
  })
  .post('/internal_articles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InternalArticlesModel.createInternalArticleHeaders,
    body: 'CreateInternalArticleRequest',
    response: { 200: 'InternalArticle', 400: 'Error', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Internal Articles'],
      summary: 'Create an internal article',
      description:
        'You can create a new internal article by making a POST request to `https://api.intercom.io/internal_articles`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      operationId: 'createInternalArticle',
    },
  })
  .get('/internal_articles/:internal_article_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InternalArticlesModel.retrieveInternalArticleParams,
    headers: InternalArticlesModel.retrieveInternalArticleHeaders,
    response: { 200: 'InternalArticle', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Internal Articles'],
      summary: 'Retrieve an internal article',
      description:
        'You can fetch the details of a single internal article by making a GET request to `https://api.intercom.io/internal_articles/<id>`.\n\nRequires the `read_articles_scope` or `read_write_articles_scope` OAuth scope.\n',
      operationId: 'retrieveInternalArticle',
    },
  })
  .put('/internal_articles/:internal_article_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InternalArticlesModel.updateInternalArticleParams,
    headers: InternalArticlesModel.updateInternalArticleHeaders,
    body: 'UpdateInternalArticleRequest',
    response: { 200: 'InternalArticle', 400: 'Error', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Internal Articles'],
      summary: 'Update an internal article',
      description:
        'You can update the details of a single internal article by making a PUT request to `https://api.intercom.io/internal_articles/<id>`.\n\nFields you leave out keep their current values.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      operationId: 'updateInternalArticle',
    },
  })
  .delete('/internal_articles/:internal_article_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InternalArticlesModel.deleteInternalArticleParams,
    headers: InternalArticlesModel.deleteInternalArticleHeaders,
    response: { 200: 'DeletedInternalArticleObject', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Internal Articles'],
      summary: 'Delete an internal article',
      description:
        'You can delete a single internal article by making a DELETE request to `https://api.intercom.io/internal_articles/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      operationId: 'deleteInternalArticle',
    },
  })
  .post('/internal_articles/:internal_article_id/tags', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InternalArticlesModel.attachTagToInternalArticleParams,
    headers: InternalArticlesModel.attachTagToInternalArticleHeaders,
    body: InternalArticlesModel.attachTagToInternalArticleBody,
    response: { 200: 'Tag', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Internal Articles', 'Tags'],
      summary: 'Add a tag to an internal article',
      description:
        'Apply an existing tag to an internal article. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      operationId: 'attachTagToInternalArticle',
    },
  })
  .delete('/internal_articles/:internal_article_id/tags/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InternalArticlesModel.detachTagFromInternalArticleParams,
    query: InternalArticlesModel.detachTagFromInternalArticleQuery,
    headers: InternalArticlesModel.detachTagFromInternalArticleHeaders,
    response: { 200: 'Tag', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Internal Articles', 'Tags'],
      summary: 'Remove a tag from an internal article',
      description:
        'Remove a tag from an internal article. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      operationId: 'detachTagFromInternalArticle',
    },
  })
  .get('/internal_articles/search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: InternalArticlesModel.searchInternalArticlesQuery,
    headers: InternalArticlesModel.searchInternalArticlesHeaders,
    response: { 200: 'InternalArticleSearchResponse', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Internal Articles'],
      summary: 'Search for internal articles',
      description:
        'You can search for internal articles by making a GET request to `https://api.intercom.io/internal_articles/search`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      operationId: 'searchInternalArticles',
    },
  })
