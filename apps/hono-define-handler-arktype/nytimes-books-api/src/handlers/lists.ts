import { Hono } from 'hono'
import {
  getListsBestSellersHistoryJsonHandler,
  getListsNamesFormatHandler,
  getListsOverviewFormatHandler,
  getListsDateListJsonHandler,
} from '../routes'

export const listsHandler = new Hono()
  .get(
    '/lists/best-sellers/history.json',
    getListsBestSellersHistoryJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/names.:format',
    getListsNamesFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/overview.:format',
    getListsOverviewFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:date/:list.json',
    getListsDateListJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
