import { Hono } from 'hono'
import {
  getFeedConnectionsHandler,
  postFeedConnectionsHandler,
  getFeedConnectionsIdHandler,
  postFeedConnectionsDeleteRequestsHandler,
} from '../routes'

export const feedConnectionsHandler = new Hono()
  .get(
    '/FeedConnections',
    getFeedConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/FeedConnections',
    postFeedConnectionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/FeedConnections/:id',
    getFeedConnectionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/FeedConnections/DeleteRequests',
    postFeedConnectionsDeleteRequestsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
