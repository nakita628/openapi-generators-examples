import { Elysia } from 'elysia'
import {
  EncodedLineStringSchema,
  GHErrorSchema,
  InfoResponseSchema,
  LineStringSchema,
  ResponseInfoSchema,
  RouteRequestSchema,
  RouteResponseSchema,
  RouteResponsePathSchema,
  VehicleProfileIdSchema,
} from '../../components/schemas'
import { RouteModel } from './model'

export const route = new Elysia()
  .model({
    EncodedLineString: EncodedLineStringSchema,
    GHError: GHErrorSchema,
    InfoResponse: InfoResponseSchema,
    LineString: LineStringSchema,
    ResponseInfo: ResponseInfoSchema,
    RouteRequest: RouteRequestSchema,
    RouteResponse: RouteResponseSchema,
    RouteResponsePath: RouteResponsePathSchema,
    VehicleProfileId: VehicleProfileIdSchema,
  })
  .get('/route', ({ query }) => { throw new Error('Not implemented') }, {
    query: RouteModel.getRouteQuery,
    response: {
      200: 'RouteResponse',
      400: 'GHError',
      401: 'GHError',
      429: 'GHError',
      500: 'GHError',
      501: 'GHError',
    },
    detail: {
      tags: ['Routing API'],
      summary: 'GET Route Endpoint',
      description:
        'The GET request is the most simple one: just specify the parameter in the URL and you are done.\nCan be tried directly in every browser.\n',
      operationId: 'getRoute',
    },
  })
  .post('/route', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RouteRequest',
    response: {
      200: 'RouteResponse',
      400: 'GHError',
      401: 'GHError',
      429: 'GHError',
      500: 'GHError',
      501: 'GHError',
    },
    detail: {
      tags: ['Routing API'],
      summary: 'POST Route Endpoint',
      description:
        'Please see the [GET endpoint](#operation/getRoute) for a simpler method on how to get started.\nIf you are familiar with POST requests and JSON then do not hesitate to continue here.\n\nEspecially when you use many locations you should get familiar with this POST endpoint as the GET endpoint\nhas an URL length limitation. Additionally the request of this POST endpoint can be compressed and can slightly\nspeed up the request.\n\nTo do a request you send JSON data. Both request scenarios GET and POST are identical except that all singular parameter names are named as their plural for a POST request.\nThe effected parameters are: `points`, `point_hints` and `snap_preventions`.\n\n**Please note that in opposite to the GET endpoint, points are specified in the order of `longitude, latitude`**.\n\nFor example `point=10,11&point=20,22` will be converted to the `points` array (plural):\n```json\n{ "points": [[11,10], [22,20]] }\n```\nNote again that also the order changes from `[latitude,longitude]` to `[longitude,latitude]`\nsimilar to [GeoJson](http://geojson.org/geojson-spec.html#examples).\n\nExample:\n```bash\ncurl -X POST -H "Content-Type: application/json" "https://graphhopper.com/api/1/route?key=[YOUR_KEY]" -d \'{"elevation":false,"points":[[-0.087891,51.534377],[-0.090637,51.467697]],"vehicle":"car"}\'\n```\n',
      operationId: 'postRoute',
    },
  })
  .get('/route/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'InfoResponse' },
    detail: {
      tags: ['Routing API'],
      summary: 'Coverage information',
      description:
        'Use this to find out details about the supported vehicle profiles and features, or if you just need to ping the server.\n',
      operationId: 'getRouteInfo',
    },
  })
