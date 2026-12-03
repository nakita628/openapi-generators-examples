import { Elysia, t } from 'elysia'
import {
  ContinentSchema,
  CountrySchema,
  IspSchema,
  LocationSchema,
  ProxySchema,
  SubdivisionSchema,
  TimingsSchema,
} from '../../components/schemas'
import { ProxyModel } from './model'

export const proxy = new Elysia()
  .model({
    Continent: ContinentSchema,
    Country: CountrySchema,
    Isp: IspSchema,
    Location: LocationSchema,
    Proxy: ProxySchema,
    Subdivision: SubdivisionSchema,
    Timings: TimingsSchema,
  })
  .get('/proxy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProxyModel.getProxyQuery,
    headers: ProxyModel.getProxyHeaders,
    response: { 200: 'Proxy', 400: t.Void(), 404: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Proxy'],
      summary: 'Gets a random proxy for chosen parameters.',
      operationId: 'getProxy',
    },
  })
