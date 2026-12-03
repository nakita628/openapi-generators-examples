import { Hono } from 'hono'
import {
  getDashboardsHandler,
  postDashboardsHandler,
  getDashboardsDashboardIdHandler,
  putDashboardsDashboardIdHandler,
  deleteDashboardsDashboardIdHandler,
} from '../routes'

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards',
    getDashboardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dashboards',
    postDashboardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboards/:dashboardId',
    getDashboardsDashboardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dashboards/:dashboardId',
    putDashboardsDashboardIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dashboards/:dashboardId',
    deleteDashboardsDashboardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
