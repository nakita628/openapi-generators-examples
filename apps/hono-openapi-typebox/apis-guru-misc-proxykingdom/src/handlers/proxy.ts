import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProxySchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(toStandardSchemaV1(ProxySchema)),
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
            schema: resolver(toStandardSchemaV1(ProxySchema)),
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
            schema: resolver(toStandardSchemaV1(ProxySchema)),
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
    toStandardSchemaV1(
      Type.Object({
        Token: Type.Optional(Type.String()),
        Address: Type.Optional(Type.String()),
        Port: Type.Optional(Type.String()),
        Protocol: Type.Optional(Type.String()),
        AccessType: Type.Optional(Type.String()),
        ResponseTime: Type.Optional(Type.String()),
        IsSsl: Type.Optional(Type.String()),
        Uptime: Type.Optional(Type.String()),
        Country: Type.Optional(Type.String()),
        Continent: Type.Optional(Type.String()),
        Timezone: Type.Optional(Type.String()),
        LastTested: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        correlation_id: Type.Optional(
          Type.String({ default: 'd85ab6a3-51a9-4359-b9d3-41f5dffb366e' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
