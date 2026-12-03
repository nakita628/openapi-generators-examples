import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CountrySchema, InstanceSchema, ProviderSchema, ZoneSchema } from '../components'

export const productsHandler = new Hono()
  .get(
    '/products/addonproviders',
    describeRoute({
      operationId: 'getProductsAddonProviders',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ProviderSchema)) } },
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
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
          description: 'getAddonProvider',
        },
      },
      tags: ['all', 'products'],
    }),
    validator('param', v.object({ provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/addonproviders/:provider_id/versions',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'products'],
    }),
    validator('param', v.object({ provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/countries',
    describeRoute({
      operationId: 'getProductsCountries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CountrySchema) } },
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
          content: { 'application/json': { schema: resolver(CountrySchema) } },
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
          content: { 'application/json': { schema: resolver(v.array(InstanceSchema)) } },
          description: 'getAvailableInstances',
        },
      },
      tags: ['all', 'products'],
    }),
    validator('query', v.partial(v.object({ for: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/instances/:type-:version',
    describeRoute({
      operationId: 'getProductsInstancesTypeVersion',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstanceSchema) } },
          description: 'getAvailableInstance',
        },
      },
      tags: ['all', 'products'],
    }),
    validator('param', v.object({ type: v.string(), version: v.string() })),
    validator('query', v.partial(v.object({ for: v.string(), app: v.string() }))),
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
      v.partial(v.object({ coupon: v.string(), orgaId: v.string(), currency: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(ZoneSchema)) } },
          description: 'getZones',
        },
      },
      tags: ['all', 'products'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
