import { Hono } from 'hono'
import {
  getStatusDashboardsHandler,
  getStatusDashboardsIdHandler,
  getStatusDashboardsIdServiceImpactsHandler,
  getStatusDashboardsUrlSlugsUrlSlugHandler,
  getStatusDashboardsUrlSlugsUrlSlugServiceImpactsHandler,
} from '../routes'

export const statusDashboardsHandler = new Hono()
  .get(
    '/status_dashboards',
    getStatusDashboardsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_dashboards/:id',
    getStatusDashboardsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_dashboards/:id/service_impacts',
    getStatusDashboardsIdServiceImpactsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_dashboards/url_slugs/:url_slug',
    getStatusDashboardsUrlSlugsUrlSlugHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_dashboards/url_slugs/:url_slug/service_impacts',
    getStatusDashboardsUrlSlugsUrlSlugServiceImpactsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
