import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CountrySchema, InstanceSchema, ProviderSchema, ZoneSchema } from '../components'

export const productsHandler = new Hono()
  .get(
    '/products/addonproviders',
    describeRoute({
      operationId: 'getProductsAddonProviders',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ProviderSchema).array()) } },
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
    validator('param', type({ provider_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/addonproviders/:provider_id/versions',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'products'],
    }),
    validator('param', type({ provider_id: 'string' })),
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
          content: { 'application/json': { schema: resolver(type(InstanceSchema).array()) } },
          description: 'getAvailableInstances',
        },
      },
      tags: ['all', 'products'],
    }),
    validator('query', type({ 'for?': 'string' })),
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
    validator('param', type({ type: 'string', version: 'string' })),
    validator('query', type({ 'for?': 'string', 'app?': 'string' })),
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
    validator('query', type({ 'coupon?': 'string', 'orgaId?': 'string', 'currency?': 'string' })),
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
          content: { 'application/json': { schema: resolver(type(ZoneSchema).array()) } },
          description: 'getZones',
        },
      },
      tags: ['all', 'products'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
