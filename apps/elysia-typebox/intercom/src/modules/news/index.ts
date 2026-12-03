import { Elysia, t } from 'elysia'
import {
  DeletedObjectSchema,
  ErrorSchema,
  NewsItemSchema,
  NewsItemRequestSchema,
  NewsfeedSchema,
  NewsfeedAssignmentSchema,
  PagesLinkSchema,
  PaginatedResponseSchema,
  UpdateNewsItemRequestSchema,
} from '../../components/schemas'
import { NewsModel } from './model'

export const news = new Elysia()
  .model({
    DeletedObject: DeletedObjectSchema,
    Error: ErrorSchema,
    NewsItem: NewsItemSchema,
    NewsItemRequest: NewsItemRequestSchema,
    Newsfeed: NewsfeedSchema,
    NewsfeedAssignment: NewsfeedAssignmentSchema,
    PagesLink: PagesLinkSchema,
    PaginatedResponse: PaginatedResponseSchema,
    UpdateNewsItemRequest: UpdateNewsItemRequestSchema,
  })
  .get('/news/news_items', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NewsModel.listNewsItemsQuery,
    headers: NewsModel.listNewsItemsHeaders,
    response: { 200: 'PaginatedResponse', 400: 'Error', 401: 'Error', 404: t.Void() },
    detail: {
      tags: ['News'],
      summary: 'List all news items',
      description:
        'You can fetch a list of all news items\n\nNews items are returned newest first, by creation date.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      operationId: 'listNewsItems',
    },
  })
  .post('/news/news_items', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: NewsModel.createNewsItemHeaders,
    body: 'NewsItemRequest',
    response: { 200: 'NewsItem', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['News'],
      summary: 'Create a news item',
      description:
        'You can create a news item\n\nRequires the `read_write_news_scope` OAuth scope.\n',
      operationId: 'createNewsItem',
    },
  })
  .get('/news/news_items/:news_item_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NewsModel.retrieveNewsItemParams,
    headers: NewsModel.retrieveNewsItemHeaders,
    response: { 200: 'NewsItem', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['News'],
      summary: 'Retrieve a news item',
      description:
        'You can fetch the details of a single news item.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      operationId: 'retrieveNewsItem',
    },
  })
  .put('/news/news_items/:news_item_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: NewsModel.updateNewsItemParams,
    headers: NewsModel.updateNewsItemHeaders,
    body: 'UpdateNewsItemRequest',
    response: { 200: 'NewsItem', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['News'],
      summary: 'Update a news item',
      description:
        'You can update a news item.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\n`title`, `body`, `state`, `deliver_silently` and `cover_image_url` keep their current values when you leave them out. `labels` and `newsfeed_assignments` do not: leaving either out clears it, so send the full list on every update. Leaving `reactions` out disables reactions, although the list in the response does not change.\n\nRequires the `read_write_news_scope` OAuth scope.\n',
      operationId: 'updateNewsItem',
    },
  })
  .delete('/news/news_items/:news_item_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NewsModel.deleteNewsItemParams,
    headers: NewsModel.deleteNewsItemHeaders,
    response: { 200: 'DeletedObject', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['News'],
      summary: 'Delete a news item',
      description:
        'You can delete a single news item.\n\nRequires the `read_write_news_scope` OAuth scope.\n',
      operationId: 'deleteNewsItem',
    },
  })
  .get('/news/newsfeeds/:newsfeed_id/items', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: NewsModel.listLiveNewsfeedItemsParams,
    query: NewsModel.listLiveNewsfeedItemsQuery,
    headers: NewsModel.listLiveNewsfeedItemsHeaders,
    response: { 200: 'PaginatedResponse', 400: 'Error', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['News'],
      summary: 'List all live newsfeed items',
      description:
        'You can fetch a list of all news items that are live on a given newsfeed\n\nNews items are returned most recently published first.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      operationId: 'listLiveNewsfeedItems',
    },
  })
  .get('/news/newsfeeds', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NewsModel.listNewsfeedsQuery,
    headers: NewsModel.listNewsfeedsHeaders,
    response: { 200: 'PaginatedResponse', 400: 'Error', 401: 'Error', 404: t.Void() },
    detail: {
      tags: ['News'],
      summary: 'List all newsfeeds',
      description:
        'You can fetch a list of all newsfeeds\n\nNewsfeeds are returned newest first, by creation date.\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      operationId: 'listNewsfeeds',
    },
  })
  .get('/news/newsfeeds/:newsfeed_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NewsModel.retrieveNewsfeedParams,
    headers: NewsModel.retrieveNewsfeedHeaders,
    response: { 200: 'Newsfeed', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['News'],
      summary: 'Retrieve a newsfeed',
      description:
        'You can fetch the details of a single newsfeed\n\nRequires the `read_news_scope` or `read_write_news_scope` OAuth scope.\n',
      operationId: 'retrieveNewsfeed',
    },
  })
