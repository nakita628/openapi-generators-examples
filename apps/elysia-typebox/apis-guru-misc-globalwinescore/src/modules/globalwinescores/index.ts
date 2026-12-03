import { Elysia, t } from 'elysia'
import { GlobalwinescoresModel } from './model'

export const globalwinescores = new Elysia()
  .get('/globalwinescores', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GlobalwinescoresModel.listHistoricalGWSQuery,
    headers: GlobalwinescoresModel.listHistoricalGWSHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['GlobalWineScore'],
      summary: 'List all historical GWS',
      description: 'Returns all available GWS',
      operationId: 'listHistoricalGWS',
    },
  })
  .get('/globalwinescores/latest', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GlobalwinescoresModel.getGlobalwinescoresLatestQuery,
    headers: GlobalwinescoresModel.getGlobalwinescoresLatestHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['GlobalWineScore'],
      summary: 'List all latest GWS',
      description: 'Returns the latest GWS available per wine/vintage.',
      operationId: 'getGlobalwinescoresLatest',
    },
  })
