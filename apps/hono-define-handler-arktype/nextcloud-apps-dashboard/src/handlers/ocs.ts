import { Hono } from 'hono'
import {
  getOcsV2PhpAppsDashboardApiV1WidgetItemsHandler,
  getOcsV2PhpAppsDashboardApiV2WidgetItemsHandler,
  getOcsV2PhpAppsDashboardApiV1WidgetsHandler,
  getOcsV2PhpAppsDashboardApiV3LayoutHandler,
  postOcsV2PhpAppsDashboardApiV3LayoutHandler,
  getOcsV2PhpAppsDashboardApiV3StatusesHandler,
  postOcsV2PhpAppsDashboardApiV3StatusesHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/dashboard/api/v1/widget-items',
    getOcsV2PhpAppsDashboardApiV1WidgetItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/dashboard/api/v2/widget-items',
    getOcsV2PhpAppsDashboardApiV2WidgetItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/dashboard/api/v1/widgets',
    getOcsV2PhpAppsDashboardApiV1WidgetsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/dashboard/api/v3/layout',
    getOcsV2PhpAppsDashboardApiV3LayoutHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/dashboard/api/v3/layout',
    postOcsV2PhpAppsDashboardApiV3LayoutHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/dashboard/api/v3/statuses',
    getOcsV2PhpAppsDashboardApiV3StatusesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/dashboard/api/v3/statuses',
    postOcsV2PhpAppsDashboardApiV3StatusesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
