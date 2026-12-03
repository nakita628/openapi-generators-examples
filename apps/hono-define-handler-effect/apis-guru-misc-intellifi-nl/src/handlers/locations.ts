import { Hono } from 'hono'
import {
  getLocationsHandler,
  postLocationsHandler,
  getLocationsIdHandler,
  putLocationsIdHandler,
  deleteLocationsIdHandler,
} from '../routes'

export const locationsHandler = new Hono()
  .get(
    '/locations',
    getLocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/locations',
    postLocationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
