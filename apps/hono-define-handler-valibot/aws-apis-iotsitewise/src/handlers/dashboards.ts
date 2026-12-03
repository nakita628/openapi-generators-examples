import { Hono } from 'hono'
import {
  postDashboardsHandler,
  getDashboardsDashboardIdHandler,
  putDashboardsDashboardIdHandler,
  deleteDashboardsDashboardIdHandler,
} from '../routes'

export const dashboardsHandler = new Hono()
  .post(
    '/dashboards',
    postDashboardsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboards/:dashboardId',
    getDashboardsDashboardIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dashboards/:dashboardId',
    putDashboardsDashboardIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dashboards/:dashboardId',
    deleteDashboardsDashboardIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
