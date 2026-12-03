import { Hono } from 'hono'
import {
  getRestV1FeedHandler,
  getRestV1FeedTodayHandler,
  getRestV1NeoBrowseHandler,
  getRestV1NeoSentryHandler,
  getRestV1NeoSentryAsteroidIdHandler,
  getRestV1NeoAsteroidIdHandler,
  getRestV1StatsHandler,
} from '../routes'

export const restHandler = new Hono()
  .get(
    '/rest/v1/feed',
    getRestV1FeedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/v1/feed/today',
    getRestV1FeedTodayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/v1/neo/browse',
    getRestV1NeoBrowseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/v1/neo/sentry',
    getRestV1NeoSentryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/v1/neo/sentry/:asteroid_id',
    getRestV1NeoSentryAsteroidIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/v1/neo/:asteroid_id',
    getRestV1NeoAsteroidIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/v1/stats',
    getRestV1StatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
