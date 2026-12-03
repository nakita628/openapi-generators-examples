import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CountrySchema, InstanceSchema, ProviderSchema, ZoneSchema } from '../components'

export const productsHandler = new Hono()
  .get(
    '/products/addonproviders',
    describeRoute({
      operationId: 'getProductsAddonProviders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProviderSchema))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProviderSchema)) },
          },
          description: 'getAddonProvider',
        },
      },
      tags: ['all', 'products'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/addonproviders/:provider_id/versions',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'products'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/countries',
    describeRoute({
      operationId: 'getProductsCountries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CountrySchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CountrySchema)) },
          },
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InstanceSchema))),
            },
          },
          description: 'getAvailableInstances',
        },
      },
      tags: ['all', 'products'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ for: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/instances/:type-:version',
    describeRoute({
      operationId: 'getProductsInstancesTypeVersion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InstanceSchema)) },
          },
          description: 'getAvailableInstance',
        },
      },
      tags: ['all', 'products'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, version: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          for: Schema.optionalKey(Schema.String),
          app: Schema.optionalKey(Schema.String),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coupon: Schema.optionalKey(Schema.String),
          orgaId: Schema.optionalKey(Schema.String),
          currency: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ZoneSchema))),
            },
          },
          description: 'getZones',
        },
      },
      tags: ['all', 'products'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
