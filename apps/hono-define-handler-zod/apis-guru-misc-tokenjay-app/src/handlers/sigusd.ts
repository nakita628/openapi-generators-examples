import { Hono } from 'hono'
import {
  getSigusdExchangeIndexHandler,
  getSigusdExchangeAmountInfoHandler,
  getSigusdPriceHandler,
} from '../routes'

export const sigusdHandler = new Hono()
  .get(
    '/sigusd/exchange/',
    getSigusdExchangeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sigusd/exchange/:amount/info',
    getSigusdExchangeAmountInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sigusd/price',
    getSigusdPriceHandler(async (c) => { throw new Error('Not implemented') }),
  )
