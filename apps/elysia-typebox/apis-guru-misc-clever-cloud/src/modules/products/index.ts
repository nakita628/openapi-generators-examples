import { Elysia, t } from 'elysia'
import {
  CountrySchema,
  FeatureSchema,
  FlavorSchema,
  InstanceSchema,
  MapSchema,
  PlanSchema,
  ProviderSchema,
  VariantSchema,
  ZoneSchema,
} from '../../components/schemas'
import { ProductsModel } from './model'

export const products = new Elysia()
  .model({
    Country: CountrySchema,
    Feature: FeatureSchema,
    Flavor: FlavorSchema,
    Instance: InstanceSchema,
    Map: MapSchema,
    Plan: PlanSchema,
    Provider: ProviderSchema,
    Variant: VariantSchema,
    Zone: ZoneSchema,
  })
  .get('/products/addonproviders', () => { throw new Error('Not implemented') }, {
    response: { 200: ProductsModel.getProductsAddonProvidersResponse200 },
    detail: { tags: ['all', 'products'], operationId: 'getProductsAddonProviders' },
  })
  .get('/products/addonproviders/:provider_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.getProductsAddonProvidersProviderIdParams,
    response: { 200: 'Provider' },
    detail: { tags: ['all', 'products'], operationId: 'getProductsAddonProvidersProviderId' },
  })
  .get('/products/addonproviders/:provider_id/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.getProductsAddonprovidersByProvider_idVersionsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['all', 'products'],
      operationId: 'getProductsAddonprovidersByProvider_idVersions',
    },
  })
  .get('/products/countries', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Country' },
    detail: { tags: ['all', 'products'], operationId: 'getProductsCountries' },
  })
  .get('/products/countrycodes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Country' },
    detail: { tags: ['all', 'products'], operationId: 'getProductsCountrycodes' },
  })
  .get('/products/instances', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductsModel.getProductsInstancesQuery,
    response: { 200: ProductsModel.getProductsInstancesResponse200 },
    detail: { tags: ['all', 'products'], operationId: 'getProductsInstances' },
  })
  .get('/products/mfa_kinds', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'products'], operationId: 'getProductsMfa_kinds' },
  })
  .get('/products/packages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductsModel.getProductsPackagesQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'products'], operationId: 'getProductsPackages' },
  })
  .get('/products/prices', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'products'], operationId: 'getProductsPrices' },
  })
  .get('/products/zones', () => { throw new Error('Not implemented') }, {
    response: { 200: ProductsModel.getProductsZonesResponse200 },
    detail: { tags: ['all', 'products'], operationId: 'getProductsZones' },
  })
