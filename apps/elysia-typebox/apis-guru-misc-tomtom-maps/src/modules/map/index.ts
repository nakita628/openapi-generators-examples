import { Elysia, t } from 'elysia'
import { MapModel } from './model'

export const map = new Elysia()
  .get('/map/:versionNumber/copyrights.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MapModel.getMapByVersionNumberCopyrightsByFormatParams,
    query: MapModel.getMapByVersionNumberCopyrightsByFormatQuery,
    response: {
      200: t.Void(),
      304: t.Void(),
      400: t.Void(),
      403: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Copyrights'],
      summary: 'Copyrights whole world',
      description:
        'The Copyrights API returns copyright information for\nthe Maps API Raster Tile Service in JSON, JSONP, or XML format.\nThis call returns copyright information for the whole world.',
      operationId: 'getMapByVersionNumberCopyrights.ByFormat',
    },
  })
  .get('/map/:versionNumber/copyrights/caption.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MapModel.getMapByVersionNumberCopyrightsCaptionByFormatParams,
    query: MapModel.getMapByVersionNumberCopyrightsCaptionByFormatQuery,
    response: {
      200: t.Void(),
      304: t.Void(),
      400: t.Void(),
      403: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Copyrights'],
      summary: 'Captions',
      description: 'This API returns copyright captions for the map service.',
      operationId: 'getMapByVersionNumberCopyrightsCaption.ByFormat',
    },
  })
  .get('/map/:versionNumber/staticimage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MapModel.getMapByVersionNumberStaticimageParams,
    query: MapModel.getMapByVersionNumberStaticimageQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Raster'],
      summary: 'Static Image',
      description:
        'The Static Image service renders a rectangular raster image\nin the style, size, and zoom level specified. The image can be requested\nusing either a center point plus width and height or a bounding box.',
      operationId: 'getMapByVersionNumberStaticimage',
    },
  })
  .get('/map/:versionNumber/wms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MapModel.GetMapParams,
    query: MapModel.GetMapQuery,
    response: { 200: t.Void(), 202: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['WMS / WMTS'],
      summary: 'GetMap',
      description:
        'The GetMap call implements the Web Map Service 1.1.1 standard\nto access TomTom raster map tiles. This service is described\nin the response to the GetCapabilities API call.',
      operationId: 'GetMap',
    },
  })
  .get('/map/:versionNumber/wms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MapModel.GetCapabilitiesParams,
    query: MapModel.GetCapabilitiesQuery,
    response: { 200: t.Void(), 202: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['WMS / WMTS'],
      summary: 'GetCapabilities',
      description:
        "The GetCapabilities call is part of TomTom's implementation of version 1.1.1\nthe Web Map Service (WMS). It provides descriptions of the other calls\nthat are available in the implementation.",
      operationId: 'GetCapabilities',
    },
  })
  .get('/map/:versionNumber/wmts/:key/:wmtsVersion/WMTSCapabilities.xml', ({ params }) => { throw new Error('Not implemented') }, {
    params: MapModel.getMapByVersionNumberWmtsByKeyByWmtsVersionWMTSCapabilitiesXmlParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['WMS / WMTS'],
      summary: 'WMTS',
      description:
        'The WMTS GetCapabilities call implements version 1.0.0 of\nthe <a href="http://www.opengeospatial.org/standards/wmts">Web Map Tile Service</a>\n(WMTS) standard. It returns metadata that allows compatible calling systems to construct\ncalls to TomTom\'s raster map tile service. See the\n<a href="/maps-api/maps-api-documentation-raster/wmts">documentation</a>\nfor more information on WMTS.',
      operationId: 'getMapByVersionNumberWmtsByKeyByWmtsVersionWMTSCapabilities.xml',
    },
  })
