import { Elysia } from 'elysia'
import {
  ContentBulkActionRequestSchema,
  ContentBulkActionResponseSchema,
  ContentSearchArticleContentItemSchema,
  ContentSearchArticleItemSchema,
  ContentSearchDefaultItemSchema,
  ContentSearchResponseSchema,
  ContentSearchResultSchema,
  ErrorSchema,
} from '../../components/schemas'
import { ContentModel } from './model'

export const content = new Elysia()
  .model({
    ContentBulkActionRequest: ContentBulkActionRequestSchema,
    ContentBulkActionResponse: ContentBulkActionResponseSchema,
    ContentSearchArticleContentItem: ContentSearchArticleContentItemSchema,
    ContentSearchArticleItem: ContentSearchArticleItemSchema,
    ContentSearchDefaultItem: ContentSearchDefaultItemSchema,
    ContentSearchResponse: ContentSearchResponseSchema,
    ContentSearchResult: ContentSearchResultSchema,
    Error: ErrorSchema,
  })
  .post('/content/bulk_actions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContentModel.bulkContentActionsHeaders,
    body: 'ContentBulkActionRequest',
    response: { 202: 'ContentBulkActionResponse', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Content'],
      summary: 'Run a bulk action on Knowledge Hub content',
      description:
        "Asynchronously run a bulk action over up to 1,000 Knowledge Hub content items.\n\nSix actions are supported:\n  * `publish` and `unpublish` — apply to `article_content` only.\n  * `delete` — permanently delete content (excludes synced sources and `external_content`).\n  * `set_availability` — toggle Fin AI Agent, Copilot, and Sales Agent availability flags.\n  * `set_audience` — manage segment membership on content.\n  * `update_tags` — apply and/or remove existing tags on content. Unlike the other\n    actions, `update_tags` addresses articles by the parent `article` id, not\n    `article_content`. Tags must already exist and not be archived; supply at least one of\n    `add_tag_ids` / `remove_tag_ids`.\n\nThe endpoint validates the request, enqueues background work, and returns 202 with a\nplaceholder envelope. Items whose `type` is not in the action's allowlist are silently\ndropped before processing. Articles imported from synced sources (Confluence, Notion,\nZendesk, Salesforce Knowledge, etc.) are silently skipped on `delete` — they can only be\nremoved by disconnecting the underlying import source.\n\nRequires the `write_content` OAuth scope.\n",
      operationId: 'bulkContentActions',
    },
  })
  .get('/content/search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ContentModel.searchContentQuery,
    headers: ContentModel.searchContentHeaders,
    response: { 200: 'ContentSearchResponse', 400: 'Error', 401: 'Error', 422: 'Error' },
    detail: {
      tags: ['Content'],
      summary: 'Search knowledge base contents',
      description:
        'Search the knowledge base contents — articles, snippets, external pages, uploaded files, and internal articles — using a keyword query.\n\nEach result row has a `type` discriminator. Most types (`content_snippet`, `external_content`, `file_source_content`, `internal_article`) return a flat `{ type, id, title }` shape. Help center articles return a nested shape with a `contents[]` array, one entry per locale.\n\nRequires the `read_content` OAuth scope.\n',
      operationId: 'searchContent',
    },
  })
