import { Hono } from 'hono'
import {
  getBrowserHandler,
  getBrowserCsvHandler,
  getBrowserViewsDetailsForClassNameHandler,
  getBrowserViewsDetailsForClassNameViewIdHandler,
  postBrowserViewsDetailsForClassNameViewIdHandler,
  getBrowserViewsForClassNameHandler,
  postBrowserViewsForClassNameHandler,
  getBrowserViewsViewIdHandler,
  putBrowserViewsViewIdHandler,
  deleteBrowserViewsViewIdHandler,
  getBrowserViewsViewIdColumnsHandler,
  putBrowserViewsViewIdColumnsHandler,
  deleteBrowserViewsViewIdColumnsColumnNameHandler,
  getBrowserViewsViewIdColumnsColumnNameSettingsHandler,
  putBrowserViewsViewIdColumnsColumnNameSettingsHandler,
  getBrowserViewsViewIdFilterHandler,
  putBrowserViewsViewIdFilterHandler,
  putBrowserViewsViewIdFilterFilterPropertyHandler,
  getBrowserViewsViewIdOrderHandler,
  putBrowserViewsViewIdOrderHandler,
  getBrowserViewsViewIdPermissionsHandler,
  putBrowserViewsViewIdPermissionsHandler,
  getBrowserViewsViewIdSettingsHandler,
  putBrowserViewsViewIdSettingsHandler,
  getBrowserViewsViewIdSettingsLocalHandler,
  putBrowserViewsViewIdSettingsLocalHandler,
} from '../routes'

export const browserHandler = new Hono()
  .get(
    '/browser',
    getBrowserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/csv',
    getBrowserCsvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/views/details/for/:className',
    getBrowserViewsDetailsForClassNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/views/details/for/:className/:viewId',
    getBrowserViewsDetailsForClassNameViewIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/browser/views/details/for/:className/:viewId',
    postBrowserViewsDetailsForClassNameViewIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/views/for/:className',
    getBrowserViewsForClassNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/browser/views/for/:className',
    postBrowserViewsForClassNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/views/:viewId',
    getBrowserViewsViewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/browser/views/:viewId',
    putBrowserViewsViewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/browser/views/:viewId',
    deleteBrowserViewsViewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/views/:viewId/columns',
    getBrowserViewsViewIdColumnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/browser/views/:viewId/columns',
    putBrowserViewsViewIdColumnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/browser/views/:viewId/columns/:columnName',
    deleteBrowserViewsViewIdColumnsColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/views/:viewId/columns/:columnName/settings',
    getBrowserViewsViewIdColumnsColumnNameSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/browser/views/:viewId/columns/:columnName/settings',
    putBrowserViewsViewIdColumnsColumnNameSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/views/:viewId/filter',
    getBrowserViewsViewIdFilterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/browser/views/:viewId/filter',
    putBrowserViewsViewIdFilterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/browser/views/:viewId/filter/:filterProperty',
    putBrowserViewsViewIdFilterFilterPropertyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/views/:viewId/order',
    getBrowserViewsViewIdOrderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/browser/views/:viewId/order',
    putBrowserViewsViewIdOrderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/views/:viewId/permissions',
    getBrowserViewsViewIdPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/browser/views/:viewId/permissions',
    putBrowserViewsViewIdPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/views/:viewId/settings',
    getBrowserViewsViewIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/browser/views/:viewId/settings',
    putBrowserViewsViewIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/browser/views/:viewId/settings/local',
    getBrowserViewsViewIdSettingsLocalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/browser/views/:viewId/settings/local',
    putBrowserViewsViewIdSettingsLocalHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
