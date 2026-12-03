import { Elysia } from 'elysia'
import {
  APIErrorResponseSchema,
  AttemptErrorCodesSchema,
  BookmarkSchema,
  BookmarkPaginatedResultSchema,
  DeletedBookmarkResponseSchema,
  EventSchema,
  EventArraySchema,
  EventStatusSchema,
  OperatorsSchema,
  OrderByDirectionSchema,
  RawBodySchema,
  SeekPaginationSchema,
  ShortEventDataSchema,
} from '../../components/schemas'
import { BookmarksModel } from './model'

export const bookmarks = new Elysia()
  .model({
    APIErrorResponse: APIErrorResponseSchema,
    AttemptErrorCodes: AttemptErrorCodesSchema,
    Bookmark: BookmarkSchema,
    BookmarkPaginatedResult: BookmarkPaginatedResultSchema,
    DeletedBookmarkResponse: DeletedBookmarkResponseSchema,
    Event: EventSchema,
    EventArray: EventArraySchema,
    EventStatus: EventStatusSchema,
    Operators: OperatorsSchema,
    OrderByDirection: OrderByDirectionSchema,
    RawBody: RawBodySchema,
    SeekPagination: SeekPaginationSchema,
    ShortEventData: ShortEventDataSchema,
  })
  .get('/bookmarks', ({ query }) => { throw new Error('Not implemented') }, {
    query: BookmarksModel.getBookmarksQuery,
    response: { 200: 'BookmarkPaginatedResult', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: { tags: ['Bookmarks'], summary: 'Get bookmarks', operationId: 'getBookmarks' },
  })
  .post('/bookmarks', ({ body }) => { throw new Error('Not implemented') }, {
    body: BookmarksModel.createBookmarkBody,
    response: { 200: 'Bookmark', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: { tags: ['Bookmarks'], summary: 'Create a bookmark', operationId: 'createBookmark' },
  })
  .get('/bookmarks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.getBookmarkParams,
    response: { 200: 'Bookmark', 404: 'APIErrorResponse' },
    detail: { tags: ['Bookmarks'], summary: 'Get a single bookmark', operationId: 'getBookmark' },
  })
  .put('/bookmarks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.updateBookmarkParams,
    body: BookmarksModel.updateBookmarkBody,
    response: {
      200: 'Bookmark',
      400: 'APIErrorResponse',
      404: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: { tags: ['Bookmarks'], summary: 'Update a bookmark', operationId: 'updateBookmark' },
  })
  .delete('/bookmarks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.deleteBookmarkParams,
    response: { 200: 'DeletedBookmarkResponse', 404: 'APIErrorResponse' },
    detail: { tags: ['Bookmarks'], summary: 'Delete a bookmark', operationId: 'deleteBookmark' },
  })
  .get('/bookmarks/:id/raw_body', ({ params }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.getBookmarkRawBodyParams,
    response: { 200: 'RawBody', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Get a bookmark raw body data',
      operationId: 'getBookmarkRawBody',
    },
  })
  .post('/bookmarks/:id/trigger', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BookmarksModel.triggerBookmarkParams,
    body: BookmarksModel.triggerBookmarkBody,
    response: {
      200: 'EventArray',
      400: 'APIErrorResponse',
      404: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: { tags: ['Bookmarks'], summary: 'Trigger a bookmark', operationId: 'triggerBookmark' },
  })
