import { Elysia, t } from 'elysia'
import { SearchModel } from './model'

export const search = new Elysia()
  .get('/search/:versionNumber/additionalData.:ext', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.getSearchByVersionNumberAdditionalDataByExtParams,
    query: SearchModel.getSearchByVersionNumberAdditionalDataByExtQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      408: t.Void(),
      414: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
      596: t.Void(),
    },
    detail: {
      tags: ['Additional Data'],
      summary: 'Additional Data',
      operationId: 'getSearchByVersionNumberAdditionalData.ByExt',
    },
  })
  .get('/search/:versionNumber/geometryFilter.:ext', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.getSearchByVersionNumberGeometryFilterByExtParams,
    query: SearchModel.getSearchByVersionNumberGeometryFilterByExtQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      596: t.Void(),
      '5XX': t.Void(),
    },
    detail: {
      tags: ['Filters'],
      summary: 'Geometry Filter',
      operationId: 'getSearchByVersionNumberGeometryFilter.ByExt',
    },
  })
  .post('/search/:versionNumber/geometryFilter.:ext', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SearchModel.postSearchByVersionNumberGeometryFilterByExtParams,
    body: SearchModel.postSearchByVersionNumberGeometryFilterByExtBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      596: t.Void(),
      '5XX': t.Void(),
    },
    detail: {
      tags: ['Filters'],
      summary: 'Geometry Filter',
      operationId: 'postSearchByVersionNumberGeometryFilter.ByExt',
    },
  })
  .get('/search/:versionNumber/nearbySearch/.:ext', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.getSearchByVersionNumberNearbySearchByExtParams,
    query: SearchModel.getSearchByVersionNumberNearbySearchByExtQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      596: t.Void(),
      '5XX': t.Void(),
    },
    detail: {
      tags: ['Search'],
      summary: 'Nearby Search',
      operationId: 'getSearchByVersionNumberNearbySearch.ByExt',
    },
  })
  .get('/search/:versionNumber/structuredGeocode.:ext', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SearchModel.getSearchByVersionNumberStructuredGeocodeByExtParams,
    query: SearchModel.getSearchByVersionNumberStructuredGeocodeByExtQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      596: t.Void(),
      '5XX': t.Void(),
    },
    detail: {
      tags: ['Geocoding'],
      summary: 'Structured Geocode',
      operationId: 'getSearchByVersionNumberStructuredGeocode.ByExt',
    },
  })
