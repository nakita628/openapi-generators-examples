import { Elysia } from 'elysia'
import {
  _4XXErrorSchemaSchema,
  _500ErrorSchemaSchema,
  AutoCompleteSearchResponseSchema,
  AutoCompleteSearchResponseItemSchema,
  RestaurantSearchProductSchema,
  RestaurantSearchResponseSchema,
  RestaurantSearchResponseItemSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    _4XXErrorSchema: _4XXErrorSchemaSchema,
    _500ErrorSchema: _500ErrorSchemaSchema,
    AutoCompleteSearchResponse: AutoCompleteSearchResponseSchema,
    AutoCompleteSearchResponseItem: AutoCompleteSearchResponseItemSchema,
    RestaurantSearchProduct: RestaurantSearchProductSchema,
    RestaurantSearchResponse: RestaurantSearchResponseSchema,
    RestaurantSearchResponseItem: RestaurantSearchResponseItemSchema,
  })
  .get('/search/autocomplete/:tenant', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.getSearchAutocompleteByTenantParams,
    query: SearchModel.getSearchAutocompleteByTenantQuery,
    response: {
      200: 'AutoCompleteSearchResponse',
      400: SearchModel.getSearchAutocompleteByTenantResponse400,
      401: '_4XXErrorSchema',
      500: '_500ErrorSchema',
      503: SearchModel.getSearchAutocompleteByTenantResponse503,
    },
    detail: {
      tags: ['Search', 'publicly-accessible'],
      summary: 'Get auto-completed search terms',
      description:
        'Provides auto-completed search terms for restaurants, cuisines and products available in a given location.',
      operationId: 'getSearchAutocompleteByTenant',
    },
  })
  .get('/search/restaurants/:tenant', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.getSearchRestaurantsByTenantParams,
    query: SearchModel.getSearchRestaurantsByTenantQuery,
    response: {
      200: 'RestaurantSearchResponse',
      400: '_4XXErrorSchema',
      401: '_4XXErrorSchema',
      422: '_4XXErrorSchema',
      500: '_500ErrorSchema',
      503: SearchModel.getSearchRestaurantsByTenantResponse503,
    },
    detail: {
      tags: ['Search', 'publicly-accessible'],
      summary: 'Search restaurants',
      description:
        'Get restaurants available in a given lat-long which match a search term.\r\nMatches can be found against the name, a cuisine or a product.',
      operationId: 'getSearchRestaurantsByTenant',
    },
  })
