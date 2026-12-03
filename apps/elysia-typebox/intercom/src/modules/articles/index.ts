import { Elysia } from 'elysia'
import {
  ArticleSchema,
  ArticleContentSchema,
  ArticleListSchema,
  ArticleListItemSchema,
  ArticleSearchHighlightsSchema,
  ArticleSearchResponseSchema,
  ArticleStatisticsSchema,
  ArticleTranslatedContentSchema,
  ArticleVersionSchema,
  ArticleVersionListSchema,
  ArticleVersionSummarySchema,
  CreateArticleRequestSchema,
  DeletedArticleObjectSchema,
  ErrorSchema,
  PagesLinkSchema,
  PublishArticleDraftRequestSchema,
  ReferenceSchema,
  TagSchema,
  TagsSchema,
  UpdateArticleRequestSchema,
} from '../../components/schemas'
import { ArticlesModel } from './model'

export const articles = new Elysia()
  .model({
    Article: ArticleSchema,
    ArticleContent: ArticleContentSchema,
    ArticleList: ArticleListSchema,
    ArticleListItem: ArticleListItemSchema,
    ArticleSearchHighlights: ArticleSearchHighlightsSchema,
    ArticleSearchResponse: ArticleSearchResponseSchema,
    ArticleStatistics: ArticleStatisticsSchema,
    ArticleTranslatedContent: ArticleTranslatedContentSchema,
    ArticleVersion: ArticleVersionSchema,
    ArticleVersionList: ArticleVersionListSchema,
    ArticleVersionSummary: ArticleVersionSummarySchema,
    CreateArticleRequest: CreateArticleRequestSchema,
    DeletedArticleObject: DeletedArticleObjectSchema,
    Error: ErrorSchema,
    PagesLink: PagesLinkSchema,
    PublishArticleDraftRequest: PublishArticleDraftRequestSchema,
    Reference: ReferenceSchema,
    Tag: TagSchema,
    Tags: TagsSchema,
    UpdateArticleRequest: UpdateArticleRequestSchema,
  })
  .get('/articles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ArticlesModel.listArticlesQuery,
    headers: ArticlesModel.listArticlesHeaders,
    response: { 200: 'ArticleList', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Articles'],
      summary: 'List all articles',
      description:
        "You can fetch a list of all articles by making a GET request to `https://api.intercom.io/articles`.\n\n> 📘 How are the articles sorted and ordered?\n>\n> Articles will be returned in descending order on the `updated_at` attribute. This means if you need to iterate through results then we'll show the most recently updated articles first.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      operationId: 'listArticles',
    },
  })
  .post('/articles', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ArticlesModel.createArticleHeaders,
    body: 'CreateArticleRequest',
    response: { 200: 'Article', 400: 'Error', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Articles'],
      summary: 'Create an article',
      description:
        "You can create a new article by making a POST request to `https://api.intercom.io/articles`.\n\n> 📘 Tags are managed separately\n>\n> Tags are returned in article responses but cannot be set in the request body. To add or remove an article's tags, use the `POST /articles/{article_id}/tags` and `DELETE /articles/{article_id}/tags/{id}` endpoints.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
      operationId: 'createArticle',
    },
  })
  .get('/articles/:article_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.retrieveArticleParams,
    headers: ArticlesModel.retrieveArticleHeaders,
    response: { 200: 'Article', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Articles'],
      summary: 'Retrieve an article',
      description:
        'You can fetch the details of a single article by making a GET request to `https://api.intercom.io/articles/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      operationId: 'retrieveArticle',
    },
  })
  .put('/articles/:article_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.updateArticleParams,
    headers: ArticlesModel.updateArticleHeaders,
    body: 'UpdateArticleRequest',
    response: { 200: 'Article', 400: 'Error', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Articles'],
      summary: 'Update an article',
      description:
        "You can update the details of a single article by making a PUT request to `https://api.intercom.io/articles/<id>`.\n\n> 📘 Tags are managed separately\n>\n> Tags are returned in article responses but cannot be set in the request body. To add or remove an article's tags, use the `POST /articles/{article_id}/tags` and `DELETE /articles/{article_id}/tags/{id}` endpoints.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
      operationId: 'updateArticle',
    },
  })
  .delete('/articles/:article_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.deleteArticleParams,
    headers: ArticlesModel.deleteArticleHeaders,
    response: { 200: 'DeletedArticleObject', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Articles'],
      summary: 'Delete an article',
      description:
        'You can delete a single article by making a DELETE request to `https://api.intercom.io/articles/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      operationId: 'deleteArticle',
    },
  })
  .get('/articles/:article_id/draft', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.retrieveArticleDraftParams,
    headers: ArticlesModel.retrieveArticleDraftHeaders,
    response: { 200: 'Article', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Articles'],
      summary: 'Retrieve an article draft',
      description:
        "Fetch the staged draft of a published article by making a GET request to\n`https://api.intercom.io/articles/<id>/draft`. The response is the article\nrendered with its draft content, leaving the live article untouched.\n\nA draft exists only when a published article has unpublished changes staged\non top of it. Returns `404` with an empty response body when the article\nhas no staged draft. An article ID that doesn't exist returns a `404` with\nthe standard error body.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      operationId: 'retrieveArticleDraft',
    },
  })
  .put('/articles/:article_id/draft', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.stageArticleDraftParams,
    headers: ArticlesModel.stageArticleDraftHeaders,
    body: 'UpdateArticleRequest',
    response: { 200: 'Article', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Articles'],
      summary: 'Stage an article draft',
      description:
        'Stage changes to a published article as a draft by making a PUT request to\n`https://api.intercom.io/articles/<id>/draft`. The live article remains\nunchanged until the draft is published.\n\nThe article must already be published; staging a draft on an article that\nhas never been published returns `422`. That `422` has the short body\n`{ "errors": [{ "message": "...", "status": 422 }] }`, with no `type`,\n`request_id` or `code`. Other `422` errors use the standard error format.\n\nOnly text content is staged: `title`, `description`, `body` or\n`body_markdown`, and `author_id`, including per-locale values in\n`translated_content`. Any other field in the request body, such as `state`,\n`parent_id`, `folder_id`, `audience_ids`, the AI availability fields or the\nscheduling fields, is still validated but not applied, so the live article is left untouched. The\nscheduling, state and placement notes on the request schema\'s other fields\ndo not apply to this endpoint, because those fields are not applied.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      operationId: 'stageArticleDraft',
    },
  })
  .post('/articles/:article_id/draft/publish', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.publishArticleDraftParams,
    headers: ArticlesModel.publishArticleDraftHeaders,
    body: 'PublishArticleDraftRequest',
    response: { 200: 'Article', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Articles'],
      summary: 'Publish an article draft',
      description:
        'Publish a staged draft by making a POST request to\n`https://api.intercom.io/articles/<id>/draft/publish`, promoting the draft\ncontent to live.\n\nOn a single-language workspace no body is required. On a multilingual\nworkspace you must list which locales to publish via the `locales` array;\nomitting it returns `422`. Returns `422` when there is no staged draft to\npublish, or when a requested locale has no pending changes.\n\nThe `422` for no staged draft has the short body\n`{ "errors": [{ "message": "...", "status": 422 }] }`, with no `type`,\n`request_id` or `code`. The other `422` errors use the standard error format.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      operationId: 'publishArticleDraft',
    },
  })
  .post('/articles/:article_id/tags', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.attachTagToArticleParams,
    headers: ArticlesModel.attachTagToArticleHeaders,
    body: ArticlesModel.attachTagToArticleBody,
    response: { 200: 'Tag', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Articles', 'Tags'],
      summary: 'Add a tag to an article',
      description:
        'Apply an existing tag to an article. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      operationId: 'attachTagToArticle',
    },
  })
  .delete('/articles/:article_id/tags/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.detachTagFromArticleParams,
    headers: ArticlesModel.detachTagFromArticleHeaders,
    response: { 200: 'Tag', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Articles', 'Tags'],
      summary: 'Remove a tag from an article',
      description:
        'Remove a tag from an article. Returns the tag that was removed, with null\n`applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      operationId: 'detachTagFromArticle',
    },
  })
  .get('/articles/:article_id/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.listArticleVersionsParams,
    query: ArticlesModel.listArticleVersionsQuery,
    headers: ArticlesModel.listArticleVersionsHeaders,
    response: { 200: 'ArticleVersionList', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Articles'],
      summary: 'List article versions',
      description:
        "Fetch the version history of an article by making a GET request to\n`https://api.intercom.io/articles/<article_id>/versions`. Versions are\nreturned newest-first as a paginated list of metadata. Use\n`GET /articles/{article_id}/versions/{id}` to retrieve a single version\nwith its full content.\n\nA `404` has an empty response body, whether the article or its content\nisn't found.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      operationId: 'listArticleVersions',
    },
  })
  .get('/articles/:article_id/versions/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ArticlesModel.retrieveArticleVersionParams,
    query: ArticlesModel.retrieveArticleVersionQuery,
    headers: ArticlesModel.retrieveArticleVersionHeaders,
    response: { 200: 'ArticleVersion', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Articles'],
      summary: 'Retrieve an article version',
      description:
        "Fetch a single prior version of an article, including its body content,\nby making a GET request to\n`https://api.intercom.io/articles/<article_id>/versions/<id>`. Returns\nthe version's full content; the live article remains untouched.\n\nA `404` has an empty response body, whether the article, its content or\nthe version isn't found.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      operationId: 'retrieveArticleVersion',
    },
  })
  .get('/articles/search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ArticlesModel.searchArticlesQuery,
    headers: ArticlesModel.searchArticlesHeaders,
    response: { 200: 'ArticleSearchResponse', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Articles'],
      summary: 'Search for articles',
      description:
        'You can search for articles by making a GET request to `https://api.intercom.io/articles/search`.\n\nIf no articles match the search, `data` is an empty array rather than an object.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      operationId: 'searchArticles',
    },
  })
