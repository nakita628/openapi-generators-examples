import { Elysia, t } from 'elysia'
import {
  ContentSnippetSchema,
  ContentSnippetCreateRequestSchema,
  ContentSnippetListSchema,
  ContentSnippetUpdateRequestSchema,
  ErrorSchema,
  ReferenceSchema,
  TagSchema,
} from '../../components/schemas'
import { ContentSnippetsModel } from './model'

export const contentSnippets = new Elysia()
  .model({
    ContentSnippet: ContentSnippetSchema,
    ContentSnippetCreateRequest: ContentSnippetCreateRequestSchema,
    ContentSnippetList: ContentSnippetListSchema,
    ContentSnippetUpdateRequest: ContentSnippetUpdateRequestSchema,
    Error: ErrorSchema,
    Reference: ReferenceSchema,
    Tag: TagSchema,
  })
  .get('/content_snippets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ContentSnippetsModel.listContentSnippetsQuery,
    headers: ContentSnippetsModel.listContentSnippetsHeaders,
    response: { 200: 'ContentSnippetList', 401: 'Error' },
    detail: {
      tags: ['Content Snippets'],
      summary: 'List all content snippets',
      description:
        'You can fetch a list of all content snippets for a workspace.\n\nRequires the `read_content_snippets` or `read_write_content_snippets` OAuth scope.\n',
      operationId: 'listContentSnippets',
    },
  })
  .post('/content_snippets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ContentSnippetsModel.createContentSnippetHeaders,
    body: 'ContentSnippetCreateRequest',
    response: { 201: 'ContentSnippet', 400: 'Error', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Content Snippets'],
      summary: 'Create a content snippet',
      description:
        'You can create a new content snippet.\n\n`title` is listed as required, but a missing, `null` or empty `title` is accepted and the snippet is created with a blank title. When `json_blocks` is omitted or `null` and `body_markdown` is omitted or blank, the snippet is created with a single empty paragraph.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      operationId: 'createContentSnippet',
    },
  })
  .get('/content_snippets/:content_snippet_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContentSnippetsModel.getContentSnippetParams,
    headers: ContentSnippetsModel.getContentSnippetHeaders,
    response: { 200: 'ContentSnippet', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Content Snippets'],
      summary: 'Retrieve a content snippet',
      description:
        'You can fetch a single content snippet by its id.\n\nRequires the `read_content_snippets` or `read_write_content_snippets` OAuth scope.\n',
      operationId: 'getContentSnippet',
    },
  })
  .put('/content_snippets/:content_snippet_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContentSnippetsModel.updateContentSnippetParams,
    headers: ContentSnippetsModel.updateContentSnippetHeaders,
    body: 'ContentSnippetUpdateRequest',
    response: { 200: 'ContentSnippet', 400: 'Error', 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Content Snippets'],
      summary: 'Update a content snippet',
      description:
        'You can update an existing content snippet.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      operationId: 'updateContentSnippet',
    },
  })
  .delete('/content_snippets/:content_snippet_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ContentSnippetsModel.deleteContentSnippetParams,
    headers: ContentSnippetsModel.deleteContentSnippetHeaders,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Content Snippets'],
      summary: 'Delete a content snippet',
      description:
        'You can delete a single content snippet by its id.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      operationId: 'deleteContentSnippet',
    },
  })
  .post('/content_snippets/:content_snippet_id/tags', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ContentSnippetsModel.attachTagToContentSnippetParams,
    headers: ContentSnippetsModel.attachTagToContentSnippetHeaders,
    body: ContentSnippetsModel.attachTagToContentSnippetBody,
    response: { 200: 'Tag', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Content Snippets', 'Tags'],
      summary: 'Add a tag to a content snippet',
      description:
        'Apply an existing tag to a content snippet. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      operationId: 'attachTagToContentSnippet',
    },
  })
  .delete('/content_snippets/:content_snippet_id/tags/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ContentSnippetsModel.detachTagFromContentSnippetParams,
    query: ContentSnippetsModel.detachTagFromContentSnippetQuery,
    headers: ContentSnippetsModel.detachTagFromContentSnippetHeaders,
    response: { 200: 'Tag', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Content Snippets', 'Tags'],
      summary: 'Remove a tag from a content snippet',
      description:
        'Remove a tag from a content snippet. Returns the tag that was removed, with\nnull `applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_content_snippets` OAuth scope.\n',
      operationId: 'detachTagFromContentSnippet',
    },
  })
