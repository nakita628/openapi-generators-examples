import { Elysia } from 'elysia'
import {
  CitiesRowSchema,
  CountriesRowSchema,
  HTTPValidationErrorSchema,
  MetaSchema,
  OpenAQCitiesResultSchema,
  OpenAQCountriesResultSchema,
  OpenAQParametersResultSchema,
  OpenAQResultSchema,
  ParametersRowSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    CitiesRow: CitiesRowSchema,
    CountriesRow: CountriesRowSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Meta: MetaSchema,
    OpenAQCitiesResult: OpenAQCitiesResultSchema,
    OpenAQCountriesResult: OpenAQCountriesResultSchema,
    OpenAQParametersResult: OpenAQParametersResultSchema,
    OpenAQResult: OpenAQResultSchema,
    ParametersRow: ParametersRowSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/v1/cities', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.cities_getv1_v1_cities_getQuery,
    response: { 200: 'OpenAQCitiesResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v1'],
      summary: 'Provides a simple listing of cities within the platform',
      operationId: 'cities_getv1_v1_cities_get',
    },
  })
  .get('/v1/countries', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.countries_getv1_v1_countries_getQuery,
    response: { 200: 'OpenAQCountriesResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v1'],
      summary: 'Countries Getv1',
      operationId: 'countries_getv1_v1_countries_get',
    },
  })
  .get('/v1/countries/:country_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.countries_get_v1_countries__country_id__getParams,
    query: V1Model.countries_get_v1_countries__country_id__getQuery,
    response: { 200: 'OpenAQCountriesResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v1'],
      summary: 'Countries Get',
      operationId: 'countries_get_v1_countries__country_id__get',
    },
  })
  .get('/v1/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.latest_v1_get_v1_latest_getQuery,
    response: { 200: 'OpenAQResult', 422: 'HTTPValidationError' },
    detail: { tags: ['v1'], summary: 'Latest V1 Get', operationId: 'latest_v1_get_v1_latest_get' },
  })
  .get('/v1/latest/:location_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.latest_v1_get_v1_latest__location_id__getParams,
    query: V1Model.latest_v1_get_v1_latest__location_id__getQuery,
    response: { 200: 'OpenAQResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v1'],
      summary: 'Latest V1 Get',
      operationId: 'latest_v1_get_v1_latest__location_id__get',
    },
  })
  .get('/v1/locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.locationsv1_get_v1_locations_getQuery,
    response: { 200: 'OpenAQResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v1'],
      summary: 'Locationsv1 Get',
      operationId: 'locationsv1_get_v1_locations_get',
    },
  })
  .get('/v1/locations/:location_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.locationsv1_get_v1_locations__location_id__getParams,
    query: V1Model.locationsv1_get_v1_locations__location_id__getQuery,
    response: { 200: 'OpenAQResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v1'],
      summary: 'Locationsv1 Get',
      operationId: 'locationsv1_get_v1_locations__location_id__get',
    },
  })
  .get('/v1/measurements', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.measurements_get_v1_v1_measurements_getQuery,
    response: {
      200: V1Model.measurements_get_v1_v1_measurements_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['v1'],
      summary: 'Measurements Get V1',
      operationId: 'measurements_get_v1_v1_measurements_get',
    },
  })
  .get('/v1/parameters', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.parameters_getv1_v1_parameters_getQuery,
    response: { 200: 'OpenAQParametersResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v1'],
      summary: 'Parameters Getv1',
      operationId: 'parameters_getv1_v1_parameters_get',
    },
  })
  .get('/v1/sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.sources_v1_get_v1_sources_getQuery,
    response: { 200: 'OpenAQResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v1'],
      summary: 'Sources V1 Get',
      operationId: 'sources_v1_get_v1_sources_get',
    },
  })
