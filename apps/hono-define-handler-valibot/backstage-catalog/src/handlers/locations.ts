import { Hono } from 'hono'
import {
  getLocationsHandler,
  postLocationsHandler,
  postLocationsByQueryHandler,
  getLocationsIdHandler,
  putLocationsIdHandler,
  deleteLocationsIdHandler,
  getLocationsByEntityKindNamespaceNameHandler,
} from '../routes'

export const locationsHandler = new Hono()
  .get(
    '/locations',
    getLocationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/locations',
    postLocationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/locations/by-query',
    postLocationsByQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locations/:id',
    getLocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/locations/:id',
    putLocationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/locations/:id',
    deleteLocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locations/by-entity/:kind/:namespace/:name',
    getLocationsByEntityKindNamespaceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
