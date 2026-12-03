import { Hono } from 'hono'
import {
  getKpiDauDataSeriesHandler,
  getKpiMauDataSeriesHandler,
  getKpiNewUsersDataSeriesHandler,
  getKpiUninstallsDataSeriesHandler,
} from '../routes'

export const kpiHandler = new Hono()
  .get(
    '/kpi/dau/data_series',
    getKpiDauDataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kpi/mau/data_series',
    getKpiMauDataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kpi/new_users/data_series',
    getKpiNewUsersDataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kpi/uninstalls/data_series',
    getKpiUninstallsDataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
