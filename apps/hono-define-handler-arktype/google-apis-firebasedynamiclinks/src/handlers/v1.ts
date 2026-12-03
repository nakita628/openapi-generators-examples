import { Hono } from 'hono'
import {
  postV1InstallAttributionHandler,
  postV1ManagedShortLinksCreateHandler,
  postV1ReopenAttributionHandler,
  postV1ShortLinksHandler,
  getV1DynamicLinkLinkStatsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/installAttribution',
    postV1InstallAttributionHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/managedShortLinks:create',
    postV1ManagedShortLinksCreateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/reopenAttribution',
    postV1ReopenAttributionHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/shortLinks',
    postV1ShortLinksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:dynamicLink/linkStats',
    getV1DynamicLinkLinkStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
