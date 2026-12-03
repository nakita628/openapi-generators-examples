import { Elysia, t } from 'elysia'
import { GeomarksModel } from './model'

export const geomarks = new Elysia()
  .post('/geomarks/copy', ({ query }) => { throw new Error('Not implemented') }, {
    query: GeomarksModel.postGeomarksCopyQuery,
    response: { 200: t.Void(), 302: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['create'],
      summary:
        'Create a new geomark by copying the geometries from one or more existing geomarks from the current server.',
      description:
        'The source geomarks can be specified by with the geomarkUrl parameter.  Repeat the parameter if sourcing from multiple geomarks',
      operationId: 'postGeomarksCopy',
    },
  })
  .post('/geomarks/new', ({ body }) => { throw new Error('Not implemented') }, {
    body: GeomarksModel.postGeomarksNewBody,
    response: { 200: t.Void(), 302: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['create'],
      summary: 'Create a new geomark',
      description:
        "Create a new geomark from the geometries read from the 'body' parameter or file.",
      operationId: 'postGeomarksNew',
    },
  })
  .get('/geomarks/:geomarkId/boundingBox.:fileFormatExtension', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GeomarksModel.getGeomarksByGeomarkIdBoundingBoxByFileFormatExtensionParams,
    query: GeomarksModel.getGeomarksByGeomarkIdBoundingBoxByFileFormatExtensionQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['boundingBox'],
      summary: 'Gets the bounding box of the geomark',
      description:
        'The source geomarks can be specified by with the geomarkUrl parameter.  Repeat the parameter if sourcing from multiple geomarks',
      operationId: 'getGeomarksByGeomarkIdBoundingBox.ByFileFormatExtension',
    },
  })
  .get('/geomarks/:geomarkId/feature.:fileFormatExtension', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GeomarksModel.getGeomarksByGeomarkIdFeatureByFileFormatExtensionParams,
    query: GeomarksModel.getGeomarksByGeomarkIdFeatureByFileFormatExtensionQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['feature'],
      summary: 'Get the feature and attribution of the geomark',
      description:
        'The geomark feature resource returns a single spatial feature with either a single (Point, LineString, Polygon) or multi-part geometry (MultiPoint, MultiLineString, MultiPolygon) and the geomark attribution.  The geometry and attribution can be downloaded as a spatial download file format in a supported coordinate system. The download files can then be used in a desktop GIS application (e.g. ArcMap), Google Earth or a web mapping application.',
      operationId: 'getGeomarksByGeomarkIdFeature.ByFileFormatExtension',
    },
  })
  .get('/geomarks/:geomarkId/parts.:fileFormatExtension', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GeomarksModel.getGeomarksByGeomarkIdPartsByFileFormatExtensionParams,
    query: GeomarksModel.getGeomarksByGeomarkIdPartsByFileFormatExtensionQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['parts'],
      summary: 'Get the individual geometries within a multi-part geometry',
      description:
        "The geomark parts resource returns a one or more spatial features. One for each part of the Geomark's geomerty. Each part contains a single (Point, LineString, Polygon) geometry and the geomark attribution.",
      operationId: 'getGeomarksByGeomarkIdParts.ByFileFormatExtension',
    },
  })
  .get('/geomarks/:geomarkId/point.:fileFormatExtension', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GeomarksModel.getGeomarksByGeomarkIdPointByFileFormatExtensionParams,
    query: GeomarksModel.getGeomarksByGeomarkIdPointByFileFormatExtensionQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['point'],
      summary: 'Gets a single spatial point representative of the geomark.',
      description:
        'The geomark point resource returns a single spatial feature with a single Point and the geomark attribution.  The point geometry will be created from the first geometry part of the Geomark. Point geomarks will return the first Point part in the geomark.  LineString geomarks will return the first coordinate of the first LineString part in the geomark. Polygon geomarks will return the centroid or another point inside the first Polygon part in the geomark. The geometry and attribution can be downloaded as a spatial download file format in a supported coordinate system. The download files can then be used in a desktop GIS application (e.g. ArcMap), Google Earth or a web mapping application.',
      operationId: 'getGeomarksByGeomarkIdPoint.ByFileFormatExtension',
    },
  })
