import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CountrySchema, InstanceSchema, ProviderSchema, ZoneSchema } from '../components'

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

export const productsHandler = new Hono()
  .get(
    '/products/addonproviders',
    describeRoute({
      operationId: 'getProductsAddonProviders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProviderSchema))),
            },
          },
          description: 'getAddonProviders',
        },
      },
      tags: ['all', 'products'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/addonproviders/:provider_id',
    describeRoute({
      operationId: 'getProductsAddonProvidersProviderId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProviderSchema)) } },
          description: 'getAddonProvider',
        },
      },
      tags: ['all', 'products'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ provider_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/addonproviders/:provider_id/versions',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'products'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ provider_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/countries',
    describeRoute({
      operationId: 'getProductsCountries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CountrySchema)) } },
          description: 'getCountries',
        },
      },
      tags: ['all', 'products'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/countrycodes',
    describeRoute({
      operationId: 'getProductsCountrycodes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CountrySchema)) } },
          description: 'getCountryCodes',
        },
      },
      tags: ['all', 'products'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/instances',
    describeRoute({
      operationId: 'getProductsInstances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InstanceSchema))),
            },
          },
          description: 'getAvailableInstances',
        },
      },
      tags: ['all', 'products'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ for: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/instances/:type-:version',
    describeRoute({
      operationId: 'getProductsInstancesTypeVersion',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InstanceSchema)) } },
          description: 'getAvailableInstance',
        },
      },
      tags: ['all', 'products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ type: Type.String(), version: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ for: Type.Optional(Type.String()), app: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/mfa_kinds',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'products'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/packages',
    describeRoute({
      operationId: 'getProductsPackages',
      responses: { '200': { description: 'getAvailablePackages' } },
      tags: ['all', 'products'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          coupon: Type.Optional(Type.String()),
          orgaId: Type.Optional(Type.String()),
          currency: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/prices',
    describeRoute({
      operationId: 'getProductsPrices',
      responses: { '200': { description: 'getExchangeRates' } },
      tags: ['all', 'products'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/zones',
    describeRoute({
      operationId: 'getProductsZones',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ZoneSchema))) },
          },
          description: 'getZones',
        },
      },
      tags: ['all', 'products'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
