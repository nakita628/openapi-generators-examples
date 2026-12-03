import { Elysia } from 'elysia'
import {
  GHErrorSchema,
  IsochroneResponseSchema,
  IsochroneResponsePolygonSchema,
  PolygonSchema,
} from '../../components/schemas'
import { IsochroneModel } from './model'

export const isochrone = new Elysia()
  .model({
    GHError: GHErrorSchema,
    IsochroneResponse: IsochroneResponseSchema,
    IsochroneResponsePolygon: IsochroneResponsePolygonSchema,
    Polygon: PolygonSchema,
  })
  .get('/isochrone', ({ query }) => { throw new Error('Not implemented') }, {
    query: IsochroneModel.getIsochroneQuery,
    response: { 200: 'IsochroneResponse', default: 'GHError' },
    detail: {
      tags: ['Isochrone API'],
      summary: 'Isochrone Endpoint',
      description:
        "### Example\nYou can get an example response via:\n\n```\ncurl \"https://graphhopper.com/api/1/isochrone?point=51.131108,12.414551&key=[YOUR_KEY]\"\n```\n\nDon't forget to replace the placeholder with your own key.\n\n### Introduction\n![Isochrone screenshot](./img/isochrone-example.png)\n\nAn isochrone of a location is ''a line connecting points at which a vehicle arrives at the same time'', see Wikipedia.\nWith the same API you can also calculate isodistances, just use the parameter distance_limit instead of time_limit`.\n\n### Use Cases\nSome possible areas in which this API may be useful to you:\n\n- real estate analysis\n- realtors\n- vehicle scheduling\n- geomarketing\n- reach of electric vehicles\n- transport planning\n- logistics (distribution and retail network planning)\n\n### API Clients and Examples\nSee the [clients](#section/API-Clients) section in the main documentation, and [live examples](https://graphhopper.com/api/1/examples/#isochrone).\n",
      operationId: 'getIsochrone',
    },
  })
