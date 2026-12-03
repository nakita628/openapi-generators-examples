import { Hono } from 'hono'
import {
  getV2IncidentsHandler,
  getV2IncidentsIdHandler,
  getV2LocationsHandler,
  getV2LocationsMarkersHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/incidents',
    getV2IncidentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/incidents/:id',
    getV2IncidentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations',
    getV2LocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/markers',
    getV2LocationsMarkersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
