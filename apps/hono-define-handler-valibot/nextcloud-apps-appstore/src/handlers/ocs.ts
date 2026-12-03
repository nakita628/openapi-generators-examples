import { Hono } from 'hono'
import {
  getOcsV2PhpAppsAppstoreApiV1AppsCategoriesHandler,
  getOcsV2PhpAppsAppstoreApiV1AppsHandler,
  postOcsV2PhpAppsAppstoreApiV1AppsEnableHandler,
  postOcsV2PhpAppsAppstoreApiV1AppsDisableHandler,
  postOcsV2PhpAppsAppstoreApiV1AppsUninstallHandler,
  postOcsV2PhpAppsAppstoreApiV1AppsUpdateHandler,
  postOcsV2PhpAppsAppstoreApiV1BundlesEnableHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/appstore/api/v1/apps/categories',
    getOcsV2PhpAppsAppstoreApiV1AppsCategoriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/appstore/api/v1/apps',
    getOcsV2PhpAppsAppstoreApiV1AppsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/apps/enable',
    postOcsV2PhpAppsAppstoreApiV1AppsEnableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/apps/disable',
    postOcsV2PhpAppsAppstoreApiV1AppsDisableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/apps/uninstall',
    postOcsV2PhpAppsAppstoreApiV1AppsUninstallHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/apps/update',
    postOcsV2PhpAppsAppstoreApiV1AppsUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/appstore/api/v1/bundles/enable',
    postOcsV2PhpAppsAppstoreApiV1BundlesEnableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
