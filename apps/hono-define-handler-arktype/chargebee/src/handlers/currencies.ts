import { Hono } from 'hono'
import {
  postCurrenciesSiteCurrencyIdAddScheduleHandler,
  postCurrenciesHandler,
  getCurrenciesSiteCurrencyIdHandler,
  postCurrenciesSiteCurrencyIdHandler,
  postCurrenciesSiteCurrencyIdRemoveScheduleHandler,
  getCurrenciesListHandler,
} from '../routes'

export const currenciesHandler = new Hono()
  .post(
    '/currencies/:site-currency-id/add_schedule',
    postCurrenciesSiteCurrencyIdAddScheduleHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/currencies',
    postCurrenciesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/currencies/:site-currency-id',
    getCurrenciesSiteCurrencyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/currencies/:site-currency-id',
    postCurrenciesSiteCurrencyIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/currencies/:site-currency-id/remove_schedule',
    postCurrenciesSiteCurrencyIdRemoveScheduleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/currencies/list',
    getCurrenciesListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
