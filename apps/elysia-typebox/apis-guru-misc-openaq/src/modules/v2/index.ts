import { Elysia, t } from 'elysia'
import {
  CitiesRowSchema,
  CountriesRowSchema,
  HTTPValidationErrorSchema,
  MetaSchema,
  OpenAQCitiesResultSchema,
  OpenAQCountriesResultSchema,
  OpenAQParametersResultSchema,
  OpenAQProjectsResultSchema,
  OpenAQResultSchema,
  ParametersRowSchema,
  ProjectParameterDetailsSchema,
  ProjectsRowSchema,
  TileJSONSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    CitiesRow: CitiesRowSchema,
    CountriesRow: CountriesRowSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Meta: MetaSchema,
    OpenAQCitiesResult: OpenAQCitiesResultSchema,
    OpenAQCountriesResult: OpenAQCountriesResultSchema,
    OpenAQParametersResult: OpenAQParametersResultSchema,
    OpenAQProjectsResult: OpenAQProjectsResultSchema,
    OpenAQResult: OpenAQResultSchema,
    ParametersRow: ParametersRowSchema,
    ProjectParameterDetails: ProjectParameterDetailsSchema,
    ProjectsRow: ProjectsRowSchema,
    TileJSON: TileJSONSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/v2/averages', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.averages_v2_get_v2_averages_getQuery,
    response: { 200: 'OpenAQResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v2'],
      summary: 'Averages V2 Get',
      operationId: 'averages_v2_get_v2_averages_get',
    },
  })
  .get('/v2/cities', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.cities_get_v2_cities_getQuery,
    response: { 200: 'OpenAQCitiesResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v2'],
      summary: 'Provides a simple listing of cities within the platform',
      operationId: 'cities_get_v2_cities_get',
    },
  })
  .get('/v2/countries', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.countries_get_v2_countries_getQuery,
    response: { 200: 'OpenAQCountriesResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v2'],
      summary: 'Countries Get',
      operationId: 'countries_get_v2_countries_get',
    },
  })
  .get('/v2/countries/:country_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.countries_get_v2_countries__country_id__getParams,
    query: V2Model.countries_get_v2_countries__country_id__getQuery,
    response: { 200: 'OpenAQCountriesResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v2'],
      summary: 'Countries Get',
      operationId: 'countries_get_v2_countries__country_id__get',
    },
  })
  .get('/v2/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.latest_get_v2_latest_getQuery,
    response: { 200: 'OpenAQResult', 422: 'HTTPValidationError' },
    detail: { tags: ['v2'], summary: 'Latest Get', operationId: 'latest_get_v2_latest_get' },
  })
  .get('/v2/latest/:location_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.latest_get_v2_latest__location_id__getParams,
    query: V2Model.latest_get_v2_latest__location_id__getQuery,
    response: { 200: 'OpenAQResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v2'],
      summary: 'Latest Get',
      operationId: 'latest_get_v2_latest__location_id__get',
    },
  })
  .get('/v2/locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.locations_get_v2_locations_getQuery,
    response: { 200: 'OpenAQResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v2'],
      summary: 'Locations Get',
      operationId: 'locations_get_v2_locations_get',
    },
  })
  .get('/v2/locations/tiles/mobile-generalized/tiles.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TileJSON' },
    detail: {
      tags: ['v2'],
      summary: 'Mobilegentilejson',
      operationId: 'mobilegentilejson_v2_locations_tiles_mobile_generalized_tiles_json_get',
    },
  })
  .get('/v2/locations/tiles/mobile/tiles.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TileJSON' },
    detail: {
      tags: ['v2'],
      summary: 'Mobiletilejson',
      operationId: 'mobiletilejson_v2_locations_tiles_mobile_tiles_json_get',
    },
  })
  .get('/v2/locations/tiles/tiles.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TileJSON' },
    detail: {
      tags: ['v2'],
      summary: 'Tilejson',
      operationId: 'tilejson_v2_locations_tiles_tiles_json_get',
    },
  })
  .get('/v2/locations/tiles/viewer', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['v2'], summary: 'Demo', operationId: 'demo_v2_locations_tiles_viewer_get' },
  })
  .get('/v2/locations/:location_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.locations_get_v2_locations__location_id__getParams,
    query: V2Model.locations_get_v2_locations__location_id__getQuery,
    response: { 200: 'OpenAQResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v2'],
      summary: 'Locations Get',
      operationId: 'locations_get_v2_locations__location_id__get',
    },
  })
  .get('/v2/manufacturers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OpenAQResult' },
    detail: { tags: ['v2'], summary: 'Mfr Get', operationId: 'mfr_get_v2_manufacturers_get' },
  })
  .get('/v2/measurements', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.measurements_get_v2_measurements_getQuery,
    response: {
      200: V2Model.measurements_get_v2_measurements_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['v2'],
      summary: 'Measurements Get',
      operationId: 'measurements_get_v2_measurements_get',
    },
  })
  .get('/v2/models', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OpenAQResult' },
    detail: { tags: ['v2'], summary: 'Model Get', operationId: 'model_get_v2_models_get' },
  })
  .get('/v2/parameters', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.parameters_get_v2_parameters_getQuery,
    response: { 200: 'OpenAQParametersResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v2'],
      summary: 'Parameters Get',
      operationId: 'parameters_get_v2_parameters_get',
    },
  })
  .get('/v2/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.projects_get_v2_projects_getQuery,
    response: { 200: 'OpenAQProjectsResult', 422: 'HTTPValidationError' },
    detail: { tags: ['v2'], summary: 'Projects Get', operationId: 'projects_get_v2_projects_get' },
  })
  .get('/v2/projects/:project_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.projects_get_v2_projects__project_id__getParams,
    query: V2Model.projects_get_v2_projects__project_id__getQuery,
    response: { 200: 'OpenAQProjectsResult', 422: 'HTTPValidationError' },
    detail: {
      tags: ['v2'],
      summary: 'Projects Get',
      operationId: 'projects_get_v2_projects__project_id__get',
    },
  })
  .get('/v2/sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.sources_get_v2_sources_getQuery,
    response: { 200: 'OpenAQResult', 422: 'HTTPValidationError' },
    detail: { tags: ['v2'], summary: 'Sources Get', operationId: 'sources_get_v2_sources_get' },
  })
  .get('/v2/sources/readme/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.readme_get_v2_sources_readme__slug__getParams,
    response: {
      200: V2Model.readme_get_v2_sources_readme__slug__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['v2'],
      summary: 'Readme Get',
      operationId: 'readme_get_v2_sources_readme__slug__get',
    },
  })
  .get('/v2/summary', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OpenAQResult' },
    detail: { tags: ['v2'], summary: 'Summary Get', operationId: 'summary_get_v2_summary_get' },
  })
