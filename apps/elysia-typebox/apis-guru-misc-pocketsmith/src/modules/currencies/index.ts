import { Elysia } from 'elysia'
import { CurrencySchema, CurrencySeparatorsSchema, ErrorSchema } from '../../components/schemas'
import { CurrenciesModel } from './model'

export const currencies = new Elysia()
  .model({
    Currency: CurrencySchema,
    CurrencySeparators: CurrencySeparatorsSchema,
    Error: ErrorSchema,
  })
  .get('/currencies', () => { throw new Error('Not implemented') }, {
    response: { 200: CurrenciesModel.getCurrenciesResponse200 },
    detail: {
      tags: ['Currencies'],
      summary: 'List currencies',
      description: 'Lists currencies supported by PocketSmith.',
      operationId: 'getCurrencies',
    },
  })
  .get('/currencies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CurrenciesModel.getCurrenciesByIdParams,
    response: { 200: 'Currency', 404: 'Error' },
    detail: {
      tags: ['Currencies'],
      summary: 'Get currency',
      description: 'Gets a particular currency by its ID.',
      operationId: 'getCurrenciesById',
    },
  })
