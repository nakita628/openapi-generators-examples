import { Hono } from 'hono'
import {
  getPublicApiVersioningTest202609WidgetsHandler,
  postPublicApiVersioningTest202609WidgetsHandler,
  getPublicApiVersioningTest202609WidgetsWidgetIdHandler,
  putPublicApiVersioningTest202609WidgetsWidgetIdHandler,
  deletePublicApiVersioningTest202609WidgetsWidgetIdHandler,
} from '../routes'

export const publicHandler = new Hono()
  .get(
    '/public/api/versioning/test/2026-09/widgets',
    getPublicApiVersioningTest202609WidgetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/api/versioning/test/2026-09/widgets',
    postPublicApiVersioningTest202609WidgetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    getPublicApiVersioningTest202609WidgetsWidgetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    putPublicApiVersioningTest202609WidgetsWidgetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/public/api/versioning/test/2026-09/widgets/:widgetId',
    deletePublicApiVersioningTest202609WidgetsWidgetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
