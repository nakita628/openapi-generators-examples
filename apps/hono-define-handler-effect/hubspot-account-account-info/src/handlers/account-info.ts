import { Hono } from 'hono'
import {
  getAccountInfo202609ApiUsageDailyPrivateAppsHandler,
  getAccountInfo202609DetailsHandler,
} from '../routes'

export const accountInfoHandler = new Hono()
  .get(
    '/account-info/2026-09/api-usage/daily/private-apps',
    getAccountInfo202609ApiUsageDailyPrivateAppsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account-info/2026-09/details',
    getAccountInfo202609DetailsHandler(async (c) => { throw new Error('Not implemented') }),
  )
