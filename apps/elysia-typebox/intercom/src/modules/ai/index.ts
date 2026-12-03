import { Elysia, t } from 'elysia'
import {
  ContentImportSourceSchema,
  ContentImportSourcesListSchema,
  CreateContentImportSourceRequestSchema,
  CreateExternalPageRequestSchema,
  ErrorSchema,
  ExternalPageSchema,
  ExternalPagesListSchema,
  PagesLinkSchema,
  ReferenceSchema,
  TagSchema,
  TagsSchema,
  UpdateContentImportSourceRequestSchema,
  UpdateExternalPageRequestSchema,
} from '../../components/schemas'
import { AiModel } from './model'

export const ai = new Elysia()
  .model({
    ContentImportSource: ContentImportSourceSchema,
    ContentImportSourcesList: ContentImportSourcesListSchema,
    CreateContentImportSourceRequest: CreateContentImportSourceRequestSchema,
    CreateExternalPageRequest: CreateExternalPageRequestSchema,
    Error: ErrorSchema,
    ExternalPage: ExternalPageSchema,
    ExternalPagesList: ExternalPagesListSchema,
    PagesLink: PagesLinkSchema,
    Reference: ReferenceSchema,
    Tag: TagSchema,
    Tags: TagsSchema,
    UpdateContentImportSourceRequest: UpdateContentImportSourceRequestSchema,
    UpdateExternalPageRequest: UpdateExternalPageRequestSchema,
  })
  .get('/ai/content_import_sources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AiModel.listContentImportSourcesQuery,
    headers: AiModel.listContentImportSourcesHeaders,
    response: { 200: 'ContentImportSourcesList', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['AI Content'],
      summary: 'List content import sources',
      description:
        'You can retrieve a list of all content import sources for a workspace.\n\n`total_count` and `pages.total_pages` are worked out from every content import source in the workspace, including deleted ones that the list leaves out, so both can be higher than the number of sources you get back across all pages. The last pages can be short or empty.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      operationId: 'listContentImportSources',
    },
  })
  .post('/ai/content_import_sources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AiModel.createContentImportSourceHeaders,
    body: 'CreateContentImportSourceRequest',
    response: { 200: 'ContentImportSource', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['AI Content'],
      summary: 'Create a content import source',
      description:
        'You can create a new content import source by sending a POST request to this endpoint.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      operationId: 'createContentImportSource',
    },
  })
  .get('/ai/content_import_sources/:source_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AiModel.getContentImportSourceParams,
    headers: AiModel.getContentImportSourceHeaders,
    response: { 200: 'ContentImportSource', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['AI Content'],
      summary: 'Retrieve a content import source',
      description:
        'You can retrieve a content import source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      operationId: 'getContentImportSource',
    },
  })
  .put('/ai/content_import_sources/:source_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AiModel.updateContentImportSourceParams,
    headers: AiModel.updateContentImportSourceHeaders,
    body: 'UpdateContentImportSourceRequest',
    response: { 200: 'ContentImportSource', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['AI Content'],
      summary: 'Update a content import source',
      description:
        'You can update an existing content import source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      operationId: 'updateContentImportSource',
    },
  })
  .delete('/ai/content_import_sources/:source_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AiModel.deleteContentImportSourceParams,
    headers: AiModel.deleteContentImportSourceHeaders,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['AI Content'],
      summary: 'Delete a content import source',
      description:
        'You can delete a content import source by making a DELETE request this endpoint. This will also delete all external pages that were imported from this source.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      operationId: 'deleteContentImportSource',
    },
  })
  .get('/ai/external_pages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AiModel.listExternalPagesQuery,
    headers: AiModel.listExternalPagesHeaders,
    response: { 200: 'ExternalPagesList', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['AI Content'],
      summary: 'List external pages',
      description:
        'You can retrieve a list of all external pages for a workspace.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      operationId: 'listExternalPages',
    },
  })
  .post('/ai/external_pages', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AiModel.createExternalPageHeaders,
    body: 'CreateExternalPageRequest',
    response: { 200: 'ExternalPage', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['AI Content'],
      summary: 'Create an external page (or update an external page by external ID)',
      description:
        'You can create a new external page by sending a POST request to this endpoint. If an external page already exists with the specified source_id and external_id, it will be updated instead.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      operationId: 'createExternalPage',
    },
  })
  .get('/ai/external_pages/:external_page_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AiModel.getExternalPageParams,
    headers: AiModel.getExternalPageHeaders,
    response: { 200: 'ExternalPage', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['AI Content'],
      summary: 'Retrieve an external page',
      description:
        'You can retrieve an external page.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      operationId: 'getExternalPage',
    },
  })
  .put('/ai/external_pages/:external_page_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AiModel.updateExternalPageParams,
    headers: AiModel.updateExternalPageHeaders,
    body: 'UpdateExternalPageRequest',
    response: { 200: 'ExternalPage', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['AI Content'],
      summary: 'Update an external page',
      description:
        'You can update an existing external page (if it was created via the API).\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      operationId: 'updateExternalPage',
    },
  })
  .delete('/ai/external_pages/:external_page_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AiModel.deleteExternalPageParams,
    headers: AiModel.deleteExternalPageHeaders,
    response: { 200: 'ExternalPage', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['AI Content'],
      summary: 'Delete an external page',
      description:
        'Sending a DELETE request for an external page will remove it from the content library UI and from being used for AI answers.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n',
      operationId: 'deleteExternalPage',
    },
  })
  .post('/ai/external_pages/:external_page_id/tags', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AiModel.attachTagToExternalPageParams,
    headers: AiModel.attachTagToExternalPageHeaders,
    body: AiModel.attachTagToExternalPageBody,
    response: { 200: 'Tag', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['AI Content', 'Tags'],
      summary: 'Add a tag to an external page',
      description:
        "Apply an existing tag to an external page. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission. Pages uploaded as files can't be tagged and return a 404.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n",
      operationId: 'attachTagToExternalPage',
    },
  })
  .delete('/ai/external_pages/:external_page_id/tags/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AiModel.detachTagFromExternalPageParams,
    headers: AiModel.detachTagFromExternalPageHeaders,
    response: { 200: 'Tag', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['AI Content', 'Tags'],
      summary: 'Remove a tag from an external page',
      description:
        "Remove a tag from an external page. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission. Pages uploaded as files can't be tagged and return a 404.\n\nOAuth tokens must have the `read_write_ai_content` scope.\n",
      operationId: 'detachTagFromExternalPage',
    },
  })
