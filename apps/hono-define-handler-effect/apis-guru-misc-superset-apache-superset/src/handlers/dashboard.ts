import { Hono } from 'hono'
import {
  getDashboardIndexHandler,
  postDashboardIndexHandler,
  deleteDashboardIndexHandler,
  getDashboardInfoHandler,
  getDashboardExportIndexHandler,
  getDashboardFavoriteStatusIndexHandler,
  postDashboardImportIndexHandler,
  getDashboardRelatedColumnNameHandler,
  getDashboardIdOrSlugHandler,
  getDashboardIdOrSlugChartsHandler,
  getDashboardIdOrSlugDatasetsHandler,
  putDashboardPkHandler,
  deleteDashboardPkHandler,
  getDashboardPkThumbnailDigestIndexHandler,
} from '../routes'

export const dashboardHandler = new Hono()
  .get(
    '/dashboard/',
    getDashboardIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dashboard/',
    postDashboardIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dashboard/',
    deleteDashboardIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboard/_info',
    getDashboardInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboard/export/',
    getDashboardExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboard/favorite_status/',
    getDashboardFavoriteStatusIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dashboard/import/',
    postDashboardImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboard/related/:column_name',
    getDashboardRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboard/:id_or_slug',
    getDashboardIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboard/:id_or_slug/charts',
    getDashboardIdOrSlugChartsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboard/:id_or_slug/datasets',
    getDashboardIdOrSlugDatasetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dashboard/:pk',
    putDashboardPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dashboard/:pk',
    deleteDashboardPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboard/:pk/thumbnail/:digest/',
    getDashboardPkThumbnailDigestIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
