import { Hono } from 'hono'
import {
  getTimeLocationsIndexHandler,
  postTimeLocationsIndexHandler,
  getTimeLocationsIdIndexHandler,
} from '../routes'

export const timeLocationsHandler = new Hono()
  .get(
    '/time_locations/',
    getTimeLocationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/time_locations/',
    postTimeLocationsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/time_locations/:id/',
    getTimeLocationsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
