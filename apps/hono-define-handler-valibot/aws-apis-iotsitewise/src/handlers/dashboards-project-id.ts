import { Hono } from 'hono'
import { getDashboardsProjectIdHandler } from '../routes'

export const dashboardsProjectIdHandler = new Hono().get(
  '/dashboards#projectId',
  getDashboardsProjectIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
