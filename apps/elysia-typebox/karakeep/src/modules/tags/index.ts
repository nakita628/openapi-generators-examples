import { Elysia, t } from 'elysia'
import {
  BookmarkSchema,
  ErrorSchema,
  PaginatedBookmarksSchema,
  TagSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    Bookmark: BookmarkSchema,
    Error: ErrorSchema,
    PaginatedBookmarks: PaginatedBookmarksSchema,
    Tag: TagSchema,
  })
  .get('/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.listTagsQuery,
    response: { 200: TagsModel.listTagsResponse200, 401: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Get all tags',
      description:
        'Retrieve a paginated list of all tags. Supports filtering by name, attached-by source, and sorting by name, usage count, or relevance.',
      operationId: 'listTags',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: TagsModel.createTagBody,
    response: { 201: TagsModel.createTagResponse201, 401: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Create a new tag',
      description:
        "Create a new tag. Tag names are normalized (trimmed and converted to the user's preferred tag style).",
      operationId: 'createTag',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/tags/:tagId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagParams,
    response: { 200: 'Tag', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Tags'],
      summary: 'Get a single tag',
      description: 'Retrieve a single tag by its ID, including the number of bookmarks using it.',
      operationId: 'getTag',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/tags/:tagId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TagsModel.deleteTagParams,
    response: { 204: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Tags'],
      summary: 'Delete a tag',
      description: 'Delete a tag. This removes the tag from all bookmarks it was attached to.',
      operationId: 'deleteTag',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/tags/:tagId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.updateTagParams,
    body: TagsModel.updateTagBody,
    response: { 200: TagsModel.updateTagResponse200, 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Tags'],
      summary: 'Update a tag',
      description: 'Rename a tag. The new name will be normalized and trimmed.',
      operationId: 'updateTag',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/tags/:tagId/bookmarks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagBookmarksParams,
    query: TagsModel.getTagBookmarksQuery,
    response: { 200: 'PaginatedBookmarks', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Tags'],
      summary: 'Get bookmarks with a tag',
      description:
        'Retrieve a paginated list of all bookmarks that have the specified tag attached.',
      operationId: 'getTagBookmarks',
      security: [{ bearerAuth: [] }],
    },
  })
