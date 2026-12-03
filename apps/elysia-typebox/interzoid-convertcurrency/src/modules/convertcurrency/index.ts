import { Elysia, t } from 'elysia'
import { ConvertcurrencyModel } from './model'

export const convertcurrency = new Elysia().get('/convertcurrency', ({ query }) => { throw new Error('Not implemented') }, {
  query: ConvertcurrencyModel.convertcurrencyQuery,
  response: {
    200: ConvertcurrencyModel.convertcurrencyResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Live Currency Rate Conversion'],
    summary: 'Converts amount in one currency to that of another',
    description:
      'Provide an amount in one currency (EUR, GBP, CNY, JPY, AUD, etc.), and also a second currency to convert it to. The API will return the result using current foreign exchange rates. See the API home page for a list of all supported currencies.',
    operationId: 'convertcurrency',
  },
})
