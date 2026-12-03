import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(ProxySchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ProxySchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ProxySchema)),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Token: Schema.optionalKey(Schema.String),
        Address: Schema.optionalKey(Schema.String),
        Port: Schema.optionalKey(Schema.String),
        Protocol: Schema.optionalKey(Schema.String),
        AccessType: Schema.optionalKey(Schema.String),
        ResponseTime: Schema.optionalKey(Schema.String),
        IsSsl: Schema.optionalKey(Schema.String),
        Uptime: Schema.optionalKey(Schema.String),
        Country: Schema.optionalKey(Schema.String),
        Continent: Schema.optionalKey(Schema.String),
        Timezone: Schema.optionalKey(Schema.String),
        LastTested: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        correlation_id: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('d85ab6a3-51a9-4359-b9d3-41f5dffb366e')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
