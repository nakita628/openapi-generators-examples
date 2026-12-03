import { Hono } from 'hono'
import {
  getLocaleHandler,
  getLocaleCodesHandler,
  getLocaleContinentsHandler,
  getLocaleCountriesHandler,
  getLocaleCountriesEuHandler,
  getLocaleCountriesPhonesHandler,
  getLocaleCurrenciesHandler,
  getLocaleLanguagesHandler,
} from '../routes'

export const localeHandler = new Hono()
  .get(
    '/locale',
    getLocaleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locale/codes',
    getLocaleCodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locale/continents',
    getLocaleContinentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locale/countries',
    getLocaleCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locale/countries/eu',
    getLocaleCountriesEuHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locale/countries/phones',
    getLocaleCountriesPhonesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locale/currencies',
    getLocaleCurrenciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locale/languages',
    getLocaleLanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
