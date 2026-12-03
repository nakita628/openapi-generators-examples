import { Hono } from 'hono'
import { getLocationsHandler, getLocationsIdHandler } from '../routes'

export const locationsHandler = new Hono()
  .get(
    '/locations',
    getLocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locations/:id',
    getLocationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
