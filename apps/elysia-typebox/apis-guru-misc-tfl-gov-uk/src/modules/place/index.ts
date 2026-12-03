import { Elysia } from 'elysia'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesAdditionalPropertiesSchema,
  TflApiPresentationEntitiesCrowdingSchema,
  TflApiPresentationEntitiesIdentifierSchema,
  TflApiPresentationEntitiesLineGroupSchema,
  TflApiPresentationEntitiesLineModeGroupSchema,
  TflApiPresentationEntitiesPassengerFlowSchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPlaceCategorySchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesTrainLoadingSchema,
} from '../../components/schemas'
import { PlaceModel } from './model'

export const place = new Elysia()
  .model({
    SystemObject: SystemObjectSchema,
    TflApiPresentationEntitiesAdditionalProperties:
      TflApiPresentationEntitiesAdditionalPropertiesSchema,
    TflApiPresentationEntitiesCrowding: TflApiPresentationEntitiesCrowdingSchema,
    TflApiPresentationEntitiesIdentifier: TflApiPresentationEntitiesIdentifierSchema,
    TflApiPresentationEntitiesLineGroup: TflApiPresentationEntitiesLineGroupSchema,
    TflApiPresentationEntitiesLineModeGroup: TflApiPresentationEntitiesLineModeGroupSchema,
    TflApiPresentationEntitiesPassengerFlow: TflApiPresentationEntitiesPassengerFlowSchema,
    TflApiPresentationEntitiesPlace: TflApiPresentationEntitiesPlaceSchema,
    TflApiPresentationEntitiesPlaceCategory: TflApiPresentationEntitiesPlaceCategorySchema,
    TflApiPresentationEntitiesStopPoint: TflApiPresentationEntitiesStopPointSchema,
    TflApiPresentationEntitiesTrainLoading: TflApiPresentationEntitiesTrainLoadingSchema,
  })
  .get('/Place', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlaceModel.Place_GetByGeoQuery,
    response: { 200: PlaceModel.Place_GetByGeoResponse200 },
    detail: {
      tags: ['Place'],
      summary:
        'Gets the places that lie within a geographic region. The geographic region of interest can either be specified\r\n            by using a lat/lon geo-point and a radius in metres to return places within the locus defined by the lat/lon of\r\n            its centre or alternatively, by the use of a bounding box defined by the lat/lon of its north-west and south-east corners.\r\n            Optionally filters on type and can strip properties for a smaller payload.',
      operationId: 'Place_GetByGeo',
    },
  })
  .get('/Place/Address/Streets/:Postcode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaceModel.Place_GetStreetsByPostCodeParams,
    query: PlaceModel.Place_GetStreetsByPostCodeQuery,
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['Place'],
      summary: 'Gets the set of streets associated with a post code.',
      operationId: 'Place_GetStreetsByPostCode',
    },
  })
  .get('/Place/Meta/Categories', () => { throw new Error('Not implemented') }, {
    response: { 200: PlaceModel.Place_MetaCategoriesResponse200 },
    detail: {
      tags: ['Place'],
      summary: 'Gets a list of all of the available place property categories and keys.',
      operationId: 'Place_MetaCategories',
    },
  })
  .get('/Place/Meta/PlaceTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: PlaceModel.Place_MetaPlaceTypesResponse200 },
    detail: {
      tags: ['Place'],
      summary: 'Gets a list of the available types of Place.',
      operationId: 'Place_MetaPlaceTypes',
    },
  })
  .get('/Place/Search', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlaceModel.Place_SearchQuery,
    response: { 200: PlaceModel.Place_SearchResponse200 },
    detail: {
      tags: ['Place'],
      summary: 'Gets all places that matches the given query',
      operationId: 'Place_Search',
    },
  })
  .get('/Place/Type/:types', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaceModel.Place_GetByTypeParams,
    query: PlaceModel.Place_GetByTypeQuery,
    response: { 200: PlaceModel.Place_GetByTypeResponse200 },
    detail: {
      tags: ['Place'],
      summary: 'Gets all places of a given type',
      operationId: 'Place_GetByType',
    },
  })
  .get('/Place/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaceModel.Place_GetParams,
    query: PlaceModel.Place_GetQuery,
    response: { 200: PlaceModel.Place_GetResponse200 },
    detail: {
      tags: ['Place'],
      summary: 'Gets the place with the given id.',
      operationId: 'Place_Get',
    },
  })
  .get('/Place/:type/At/:Lat/:Lon', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaceModel.Place_GetAtParams,
    query: PlaceModel.Place_GetAtQuery,
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['Place'],
      summary:
        'Gets any places of the given type whose geography intersects the given latitude and longitude. In practice this means the Place\r\n            must be polygonal e.g. a BoroughBoundary.',
      operationId: 'Place_GetAt',
    },
  })
  .get('/Place/:type/overlay/:z/:Lat/:Lon/:width/:height', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaceModel.Place_GetOverlayParams,
    query: PlaceModel.Place_GetOverlayQuery,
    response: { 200: 'SystemObject' },
    detail: {
      tags: ['Place'],
      summary: 'Gets the place overlay for a given set of co-ordinates and a given width/height.',
      operationId: 'Place_GetOverlay',
    },
  })
