import { Elysia } from 'elysia'
import { CurrenciesSchema, CurrencySchema, CurrencyCodeSchema } from '../../components/schemas'
import { CurrenciesModel } from './model'

export const currencies = new Elysia()
  .model({
    Currencies: CurrenciesSchema,
    Currency: CurrencySchema,
    CurrencyCode: CurrencyCodeSchema,
  })
  .get('/Currencies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CurrenciesModel.getCurrenciesQuery,
    headers: CurrenciesModel.getCurrenciesHeaders,
    response: { 200: 'Currencies' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves currencies for your Xero organisation',
      operationId: 'getCurrencies',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .put('/Currencies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CurrenciesModel.createCurrencyHeaders,
    body: 'Currency',
    response: { 200: 'Currencies' },
    detail: {
      tags: ['Accounting'],
      summary: 'Create a new currency for a Xero organisation',
      operationId: 'createCurrency',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
