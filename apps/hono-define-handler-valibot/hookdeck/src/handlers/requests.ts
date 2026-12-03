import { Hono } from 'hono'
import {
  getRequestsHandler,
  getRequestsIdHandler,
  getRequestsIdRawBodyHandler,
  postRequestsIdRetryHandler,
  getRequestsIdEventsHandler,
  getRequestsIdIgnoredEventsHandler,
} from '../routes'

export const requestsHandler = new Hono()
  .get(
    '/requests',
    getRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/:id',
    getRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/:id/raw_body',
    getRequestsIdRawBodyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/requests/:id/retry',
    postRequestsIdRetryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/:id/events',
    getRequestsIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/requests/:id/ignored_events',
    getRequestsIdIgnoredEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
