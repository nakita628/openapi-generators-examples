import { Hono } from 'hono'
import {
  getApplicationSearchApplicationNameHandler,
  putApplicationSearchApplicationNameHandler,
  deleteApplicationSearchApplicationNameHandler,
  getApplicationAnalyticsNameHandler,
  putApplicationAnalyticsNameHandler,
  deleteApplicationAnalyticsNameHandler,
  getApplicationAnalyticsHandler,
  getApplicationSearchApplicationHandler,
  postApplicationAnalyticsCollectionNameEventEventTypeHandler,
  postApplicationSearchApplicationNameRenderQueryHandler,
  getApplicationSearchApplicationNameSearchHandler,
  postApplicationSearchApplicationNameSearchHandler,
} from '../routes'

export const applicationHandler = new Hono()
  .get(
    '/_application/search_application/:name',
    getApplicationSearchApplicationNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_application/search_application/:name',
    putApplicationSearchApplicationNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_application/search_application/:name',
    deleteApplicationSearchApplicationNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_application/analytics/:name',
    getApplicationAnalyticsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_application/analytics/:name',
    putApplicationAnalyticsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_application/analytics/:name',
    deleteApplicationAnalyticsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_application/analytics',
    getApplicationAnalyticsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_application/search_application',
    getApplicationSearchApplicationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_application/analytics/:collection_name/event/:event_type',
    postApplicationAnalyticsCollectionNameEventEventTypeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/_application/search_application/:name/_render_query',
    postApplicationSearchApplicationNameRenderQueryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_application/search_application/:name/_search',
    getApplicationSearchApplicationNameSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_application/search_application/:name/_search',
    postApplicationSearchApplicationNameSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
