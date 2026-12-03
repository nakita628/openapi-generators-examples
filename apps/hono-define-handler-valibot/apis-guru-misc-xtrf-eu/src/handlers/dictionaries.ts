import { Hono } from 'hono'
import {
  getDictionariesActiveHandler,
  getDictionariesAllHandler,
  getDictionariesCurrencyIsoCodeExchangeRateHandler,
  postDictionariesCurrencyIsoCodeExchangeRateHandler,
  getDictionariesTypeActiveHandler,
  getDictionariesTypeAllHandler,
  getDictionariesTypeIdHandler,
} from '../routes'

export const dictionariesHandler = new Hono()
  .get(
    '/dictionaries/active',
    getDictionariesActiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dictionaries/all',
    getDictionariesAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dictionaries/currency/:isoCode/exchangeRate',
    getDictionariesCurrencyIsoCodeExchangeRateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dictionaries/currency/:isoCode/exchangeRate',
    postDictionariesCurrencyIsoCodeExchangeRateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dictionaries/:type/active',
    getDictionariesTypeActiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dictionaries/:type/all',
    getDictionariesTypeAllHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dictionaries/:type/:id',
    getDictionariesTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
