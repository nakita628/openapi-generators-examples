import { Elysia, t } from 'elysia'
import {
  BookmarkSchema,
  BookmarkReadableContentSchema,
  ErrorSchema,
  HighlightSchema,
  ListSchema,
  PaginatedBookmarksSchema,
  TagIdSchema,
} from '../../components/schemas'
import { BookmarksModel } from './model'

export const bookmarks = new Elysia()
  .model({
    Bookmark: BookmarkSchema,
    BookmarkReadableContent: BookmarkReadableContentSchema,
    Error: ErrorSchema,
    Highlight: HighlightSchema,
    List: ListSchema,
    PaginatedBookmarks: PaginatedBookmarksSchema,
    TagId: TagIdSchema,
  })
  .get('/bookmarks', ({ query }) => { throw new Error('Not implemented') }, {
    query: BookmarksModel.listBookmarksQuery,
    response: { 200: 'PaginatedBookmarks', 401: t.Void() },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Get all bookmarks',
      description:
        'Retrieve a paginated list of all bookmarks for the authenticated user. Supports filtering by archived/favourited status and sorting by date.',
      operationId: 'listBookmarks',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/bookmarks', ({ body }) => { throw new Error('Not implemented') }, {
    body: BookmarksModel.createBookmarkBody,
    response: { 200: 'Bookmark', 201: 'Bookmark', 400: 'Error', 401: t.Void() },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Create a new bookmark',
      description:
        'Create a new bookmark. The bookmark type (link, text, or asset) is determined by the `type` field in the request body. For link bookmarks, if the URL already exists, the existing bookmark is returned with a 200 status.',
      operationId: 'createBookmark',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/bookmarks/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: BookmarksModel.searchBookmarksQuery,
    response: { 200: 'PaginatedBookmarks', 401: t.Void() },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Search bookmarks',
      description:
        'Search across all bookmarks using full-text, semantic, or hybrid ranking. Full-text search covers bookmark titles, content, descriptions, and notes. Results default to full-text relevance sorting; semantic and hybrid modes support relevance sorting only.',
      operationId: 'searchBookmarks',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/bookmarks/check-url', ({ query }) => { throw new Error('Not implemented') }, {
    query: BookmarksModel.checkBookmarkUrlQuery,
    response: { 200: BookmarksModel.checkBookmarkUrlResponse200, 401: t.Void() },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Check if a URL exists in bookmarks',
      description:
        'Check if a URL is already bookmarked. Uses substring matching to find candidates, then normalizes URLs (ignoring hash fragments and trailing slashes) for exact comparison.',
      operationId: 'checkBookmarkUrl',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/bookmarks/:bookmarkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.getBookmarkParams,
    query: BookmarksModel.getBookmarkQuery,
    response: { 200: 'Bookmark', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Get a single bookmark',
      description: 'Retrieve a single bookmark by its ID, including its tags, content, and assets.',
      operationId: 'getBookmark',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/bookmarks/:bookmarkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.deleteBookmarkParams,
    response: { 204: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Delete a bookmark',
      description:
        'Permanently delete a bookmark and all its associated data (tags, highlights, assets).',
      operationId: 'deleteBookmark',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/bookmarks/:bookmarkId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.updateBookmarkParams,
    body: BookmarksModel.updateBookmarkBody,
    response: { 200: BookmarksModel.updateBookmarkResponse200, 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Update a bookmark',
      description:
        'Partially update a bookmark. Only the fields provided in the request body will be updated. Supports updating common fields (title, note, archived, favourited) as well as type-specific fields.',
      operationId: 'updateBookmark',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/bookmarks/:bookmarkId/content', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.getBookmarkReadableContentParams,
    query: BookmarksModel.getBookmarkReadableContentQuery,
    response: {
      200: 'BookmarkReadableContent',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
    },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Get readable bookmark content',
      description:
        'Retrieve a bounded chunk of an agent-readable bookmark representation. Link content is rendered from extracted HTML; text and media bookmarks use their stored or extracted text. Continue reading by passing the opaque `nextCursor` from the previous response.',
      operationId: 'getBookmarkReadableContent',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/bookmarks/:bookmarkId/summarize', ({ params }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.summarizeBookmarkParams,
    response: { 200: BookmarksModel.summarizeBookmarkResponse200, 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Summarize a bookmark',
      description:
        'Trigger AI summarization for a bookmark. The summary is generated asynchronously and attached to the bookmark. Returns the updated bookmark record.',
      operationId: 'summarizeBookmark',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/bookmarks/:bookmarkId/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.attachTagsToBookmarkParams,
    body: BookmarksModel.attachTagsToBookmarkBody,
    response: { 200: BookmarksModel.attachTagsToBookmarkResponse200, 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Attach tags to a bookmark',
      description:
        "Attach one or more tags to a bookmark. Tags can be identified by ID or name. If a tag name is provided and the tag doesn't exist, it will be created automatically.",
      operationId: 'attachTagsToBookmark',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/bookmarks/:bookmarkId/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.detachTagsFromBookmarkParams,
    body: BookmarksModel.detachTagsFromBookmarkBody,
    response: {
      200: BookmarksModel.detachTagsFromBookmarkResponse200,
      401: t.Void(),
      404: 'Error',
    },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Detach tags from a bookmark',
      description: 'Detach one or more tags from a bookmark. Tags can be identified by ID or name.',
      operationId: 'detachTagsFromBookmark',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/bookmarks/:bookmarkId/lists', ({ params }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.getBookmarkListsParams,
    response: { 200: BookmarksModel.getBookmarkListsResponse200, 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Get lists of a bookmark',
      description: 'Retrieve all lists that contain the specified bookmark.',
      operationId: 'getBookmarkLists',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/bookmarks/:bookmarkId/highlights', ({ params }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.getBookmarkHighlightsParams,
    response: { 200: BookmarksModel.getBookmarkHighlightsResponse200, 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Get highlights of a bookmark',
      description: 'Retrieve all text highlights within the specified bookmark.',
      operationId: 'getBookmarkHighlights',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/bookmarks/:bookmarkId/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.attachAssetToBookmarkParams,
    body: BookmarksModel.attachAssetToBookmarkBody,
    response: { 201: BookmarksModel.attachAssetToBookmarkResponse201, 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Attach asset to a bookmark',
      description:
        'Attach a previously uploaded asset to a bookmark. The asset must be uploaded first via the POST /assets endpoint.',
      operationId: 'attachAssetToBookmark',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/bookmarks/:bookmarkId/assets/:assetId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.replaceAssetOnBookmarkParams,
    body: BookmarksModel.replaceAssetOnBookmarkBody,
    response: { 204: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Replace asset on a bookmark',
      description:
        'Replace an existing asset on a bookmark with a different previously uploaded asset.',
      operationId: 'replaceAssetOnBookmark',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/bookmarks/:bookmarkId/assets/:assetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.detachAssetFromBookmarkParams,
    response: { 204: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Detach asset from a bookmark',
      description: 'Detach an asset from a bookmark.',
      operationId: 'detachAssetFromBookmark',
      security: [{ bearerAuth: [] }],
    },
  })
