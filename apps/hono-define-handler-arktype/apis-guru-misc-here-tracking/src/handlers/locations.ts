import { Hono } from 'hono'
import {
  getLocationsV4Handler,
  postLocationsV4Handler,
  deleteLocationsV4Handler,
  getLocationsV4HealthHandler,
  getLocationsV4VersionHandler,
  getLocationsV4LocationIdHandler,
  putLocationsV4LocationIdHandler,
  deleteLocationsV4LocationIdHandler,
} from '../routes'

export const locationsHandler = new Hono()
  .get(
    '/locations/v4',
    getLocationsV4Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/locations/v4',
    postLocationsV4Handler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/locations/v4',
    deleteLocationsV4Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locations/v4/health',
    getLocationsV4HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locations/v4/version',
    getLocationsV4VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locations/v4/:locationId',
    getLocationsV4LocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/locations/v4/:locationId',
    putLocationsV4LocationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/locations/v4/:locationId',
    deleteLocationsV4LocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
