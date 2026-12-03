import { Hono } from 'hono'
import {
  postSettingsCurrencies202609CentralFxRatesAddCurrencyHandler,
  getSettingsCurrencies202609CentralFxRatesInformationHandler,
  getSettingsCurrencies202609CentralFxRatesUnsupportedCurrenciesHandler,
  getSettingsCurrencies202609CodesHandler,
  getSettingsCurrencies202609CompanyCurrencyHandler,
  putSettingsCurrencies202609CompanyCurrencyHandler,
  getSettingsCurrencies202609ExchangeRatesHandler,
  postSettingsCurrencies202609ExchangeRatesHandler,
  postSettingsCurrencies202609ExchangeRatesBatchCreateHandler,
  postSettingsCurrencies202609ExchangeRatesBatchReadHandler,
  postSettingsCurrencies202609ExchangeRatesBatchUpdateHandler,
  getSettingsCurrencies202609ExchangeRatesCurrentHandler,
  postSettingsCurrencies202609ExchangeRatesUpdateVisibilityHandler,
  getSettingsCurrencies202609ExchangeRatesExchangeRateIdHandler,
  patchSettingsCurrencies202609ExchangeRatesExchangeRateIdHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .post(
    '/settings/currencies/2026-09/central-fx-rates/add-currency',
    postSettingsCurrencies202609CentralFxRatesAddCurrencyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/currencies/2026-09/central-fx-rates/information',
    getSettingsCurrencies202609CentralFxRatesInformationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/currencies/2026-09/central-fx-rates/unsupported-currencies',
    getSettingsCurrencies202609CentralFxRatesUnsupportedCurrenciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/currencies/2026-09/codes',
    getSettingsCurrencies202609CodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/currencies/2026-09/company-currency',
    getSettingsCurrencies202609CompanyCurrencyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings/currencies/2026-09/company-currency',
    putSettingsCurrencies202609CompanyCurrencyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/currencies/2026-09/exchange-rates',
    getSettingsCurrencies202609ExchangeRatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/currencies/2026-09/exchange-rates',
    postSettingsCurrencies202609ExchangeRatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/currencies/2026-09/exchange-rates/batch/create',
    postSettingsCurrencies202609ExchangeRatesBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/currencies/2026-09/exchange-rates/batch/read',
    postSettingsCurrencies202609ExchangeRatesBatchReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/currencies/2026-09/exchange-rates/batch/update',
    postSettingsCurrencies202609ExchangeRatesBatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/currencies/2026-09/exchange-rates/current',
    getSettingsCurrencies202609ExchangeRatesCurrentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/currencies/2026-09/exchange-rates/update-visibility',
    postSettingsCurrencies202609ExchangeRatesUpdateVisibilityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/currencies/2026-09/exchange-rates/:exchangeRateId',
    getSettingsCurrencies202609ExchangeRatesExchangeRateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/currencies/2026-09/exchange-rates/:exchangeRateId',
    patchSettingsCurrencies202609ExchangeRatesExchangeRateIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
