import { Elysia, t } from 'elysia'
import { BulklookupModel } from './model'

export const bulklookup = new Elysia().get('/BulkLookup', ({ query }) => { throw new Error('Not implemented') }, {
  query: BulklookupModel.getBulkLookupQuery,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: [],
    description: 'BulkLookup endpoint: Returns the geolocation data of multiple IP Addresses.',
    operationId: 'getBulkLookup',
  },
})
