import { Hono } from 'hono'
import { getDashboardChartsHandler, getDashboardCountsHandler } from '../routes'

export const dashboardHandler = new Hono()
  .get(
    '/dashboard/charts',
    getDashboardChartsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dashboard/counts',
    getDashboardCountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
