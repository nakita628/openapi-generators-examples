import { Elysia, t } from 'elysia'
import { JurisdictionModel } from './model'

export const jurisdiction = new Elysia().get('/jurisdiction', ({ query }) => { throw new Error('Not implemented') }, {
  query: JurisdictionModel.getJurisdictionQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['resources'],
    summary: 'Lists the jurisdictions publishing data through this Open511 API implementation',
    operationId: 'getJurisdiction',
  },
})
