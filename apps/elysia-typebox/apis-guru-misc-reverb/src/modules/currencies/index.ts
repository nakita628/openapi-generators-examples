import { Elysia, t } from 'elysia'
import { CurrenciesModel } from './model'

export const currencies = new Elysia()
  .get('/currencies/display', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['currencies'],
      summary: 'List of supported display currencies for browsing listings',
      description: 'List of supported display currencies for browsing listings',
      operationId: 'getCurrenciesDisplay',
    },
  })
  .get('/currencies/listing', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['currencies'],
      summary: 'List of supported listing currencies for shops',
      description: 'List of supported listing currencies for shops',
      operationId: 'getCurrenciesListing',
    },
  })
