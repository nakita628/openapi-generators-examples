import { Elysia, t } from 'elysia'
import {
  CountryCodeSchema,
  CurrencyCodeSchema,
  ErrorSchema,
  FeedConnectionSchema,
  FeedConnectionsSchema,
  PaginationSchema,
} from '../../components/schemas'
import { FeedconnectionsModel } from './model'

export const feedconnections = new Elysia()
  .model({
    CountryCode: CountryCodeSchema,
    CurrencyCode: CurrencyCodeSchema,
    Error: ErrorSchema,
    FeedConnection: FeedConnectionSchema,
    FeedConnections: FeedConnectionsSchema,
    Pagination: PaginationSchema,
  })
  .get('/FeedConnections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FeedconnectionsModel.getFeedConnectionsQuery,
    headers: FeedconnectionsModel.getFeedConnectionsHeaders,
    response: { 202: 'FeedConnections', 400: t.Void() },
    detail: {
      tags: ['BankFeeds'],
      summary: 'Searches for feed connections',
      description:
        'By passing in the appropriate options, you can search for available feed connections in the system.',
      operationId: 'getFeedConnections',
      security: [{ OAuth2: ['bankfeeds'] }],
    },
  })
  .post('/FeedConnections', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FeedconnectionsModel.createFeedConnectionsHeaders,
    body: 'FeedConnections',
    response: { 202: 'FeedConnections', 400: 'FeedConnections' },
    detail: {
      tags: ['BankFeeds'],
      summary: 'Create one or more new feed connection',
      description:
        'By passing in the FeedConnections array object in the body, you can create one or more new feed connections',
      operationId: 'createFeedConnections',
      security: [{ OAuth2: ['bankfeeds'] }],
    },
  })
  .get('/FeedConnections/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FeedconnectionsModel.getFeedConnectionParams,
    headers: FeedconnectionsModel.getFeedConnectionHeaders,
    response: { 200: 'FeedConnection', 400: t.Void() },
    detail: {
      tags: ['BankFeeds'],
      summary: 'Retrieve single feed connection based on a unique id provided',
      description:
        'By passing in a FeedConnection Id options, you can search for matching feed connections',
      operationId: 'getFeedConnection',
      security: [{ OAuth2: ['bankfeeds'] }],
    },
  })
  .post('/FeedConnections/DeleteRequests', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FeedconnectionsModel.deleteFeedConnectionsHeaders,
    body: 'FeedConnections',
    response: { 202: 'FeedConnections', 400: t.Void() },
    detail: {
      tags: ['BankFeeds'],
      summary: 'Delete an existing feed connection',
      description:
        'By passing in FeedConnections array object in the body, you can delete a feed connection.',
      operationId: 'deleteFeedConnections',
      security: [{ OAuth2: ['bankfeeds'] }],
    },
  })
