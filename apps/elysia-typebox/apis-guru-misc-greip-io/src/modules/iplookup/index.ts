import { Elysia, t } from 'elysia'
import { IplookupModel } from './model'

export const iplookup = new Elysia().get('/IPLookup', ({ query }) => { throw new Error('Not implemented') }, {
  query: IplookupModel.getIPLookupQuery,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: [],
    description: 'IPLookup endpoint: Returns the geolocation data of a specific IP Address.',
    operationId: 'getIPLookup',
  },
})
