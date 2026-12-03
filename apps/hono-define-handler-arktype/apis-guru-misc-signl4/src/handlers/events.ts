import { Hono } from 'hono'
import {
  postEventsPagedHandler,
  getEventsEventIdOverviewHandler,
  getEventsEventIdParametersHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .post(
    '/events/paged',
    postEventsPagedHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:eventId/overview',
    getEventsEventIdOverviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/:eventId/parameters',
    getEventsEventIdParametersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
