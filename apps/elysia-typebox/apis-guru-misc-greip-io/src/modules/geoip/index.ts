import { Elysia, t } from 'elysia'
import { GeoipModel } from './model'

export const geoip = new Elysia().get('/GeoIP', ({ query }) => { throw new Error('Not implemented') }, {
  query: GeoipModel.getGeoIPQuery,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: [],
    description: 'GeoIP endpoint: Returns the geolocation data of the visitor.',
    operationId: 'getGeoIP',
  },
})
