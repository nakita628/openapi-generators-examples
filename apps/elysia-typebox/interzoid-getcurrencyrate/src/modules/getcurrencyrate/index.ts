import { Elysia, t } from 'elysia'
import { GetcurrencyrateModel } from './model'

export const getcurrencyrate = new Elysia().get('/getcurrencyrate', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetcurrencyrateModel.getcurrencyrateQuery,
  response: {
    200: GetcurrencyrateModel.getcurrencyrateResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Currency Rates'],
    summary: 'Gets a foreign currency rate for one US Dollar',
    description:
      'Use a currency symbol (EUR, GBP, CNY, JPY, AUD, etc.) to obtain a live currency foreign exchange rate for one US Dollar. See the API home page for list of all supported currencies.',
    operationId: 'getcurrencyrate',
  },
})
