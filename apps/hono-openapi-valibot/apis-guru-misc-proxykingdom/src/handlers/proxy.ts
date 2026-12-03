import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProxySchema } from '../components'

export const proxyHandler = new Hono().get(
  '/proxy',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              accessType: 'Elite',
              address: '86.125.112.230',
              isSsl: true,
              isp: { id: 10232, name: 'Comcast' },
              lastTested: '2023-03-20T18:36:08Z',
              location: {
                accuracyRadius: 1,
                cityName: 'Timișoara',
                continent: { code: 'EU', name: 'Europe' },
                country: { code: 'RO', name: 'Romania' },
                latitude: 45.7537,
                longitude: 21.7537,
                postalCode: '300011',
                subdivisions: [{ code: 'TM', name: 'Timis' }],
                timezone: 'Europe/Bucharest',
              },
              port: 30897,
              protocol: 'Socks4',
              timings: { connectTime: 0.506, firstByteTime: 0.607, responseTime: 1.092 },
              uptime: 0.88,
            },
            schema: resolver(ProxySchema),
          },
          'text/json': {
            example: {
              accessType: 'Elite',
              address: '86.125.112.230',
              isSsl: true,
              isp: { id: 10232, name: 'Comcast' },
              lastTested: '2023-03-20T18:36:08Z',
              location: {
                accuracyRadius: 1,
                cityName: 'Timișoara',
                continent: { code: 'EU', name: 'Europe' },
                country: { code: 'RO', name: 'Romania' },
                latitude: 45.7537,
                longitude: 21.7537,
                postalCode: '300011',
                subdivisions: [{ code: 'TM', name: 'Timis' }],
                timezone: 'Europe/Bucharest',
              },
              port: 30897,
              protocol: 'Socks4',
              timings: { connectTime: 0.506, firstByteTime: 0.607, responseTime: 1.092 },
              uptime: 0.88,
            },
            schema: resolver(ProxySchema),
          },
          'text/plain': {
            example: {
              accessType: 'Elite',
              address: '86.125.112.230',
              isSsl: true,
              isp: { id: 10232, name: 'Comcast' },
              lastTested: '2023-03-20T18:36:08Z',
              location: {
                accuracyRadius: 1,
                cityName: 'Timișoara',
                continent: { code: 'EU', name: 'Europe' },
                country: { code: 'RO', name: 'Romania' },
                latitude: 45.7537,
                longitude: 21.7537,
                postalCode: '300011',
                subdivisions: [{ code: 'TM', name: 'Timis' }],
                timezone: 'Europe/Bucharest',
              },
              port: 30897,
              protocol: 'Socks4',
              timings: { connectTime: 0.506, firstByteTime: 0.607, responseTime: 1.092 },
              uptime: 0.88,
            },
            schema: resolver(ProxySchema),
          },
        },
        description: 'Success',
      },
      '400': { description: 'Invalid proxy filter provided.' },
      '404': { description: 'No Proxy found for GetProxy by filter.' },
      '429': { description: 'Subscription limit reached.' },
      '500': { description: 'Technical Error.' },
    },
    summary: 'Gets a random proxy for chosen parameters.',
    tags: ['Proxy'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        Token: v.string(),
        Address: v.string(),
        Port: v.string(),
        Protocol: v.string(),
        AccessType: v.string(),
        ResponseTime: v.string(),
        IsSsl: v.string(),
        Uptime: v.string(),
        Country: v.string(),
        Continent: v.string(),
        Timezone: v.string(),
        LastTested: v.string(),
      }),
    ),
  ),
  validator(
    'header',
    v.object({ correlation_id: v.optional(v.string(), 'd85ab6a3-51a9-4359-b9d3-41f5dffb366e') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
