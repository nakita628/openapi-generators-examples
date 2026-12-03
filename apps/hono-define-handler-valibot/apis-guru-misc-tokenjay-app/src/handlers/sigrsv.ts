import { Hono } from 'hono'
import {
  getSigrsvExchangeIndexHandler,
  getSigrsvExchangeAmountInfoHandler,
  getSigrsvPriceHandler,
} from '../routes'

export const sigrsvHandler = new Hono()
  .get(
    '/sigrsv/exchange/',
    getSigrsvExchangeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sigrsv/exchange/:amount/info',
    getSigrsvExchangeAmountInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sigrsv/price',
    getSigrsvPriceHandler(async (c) => { throw new Error('Not implemented') }),
  )
