import { Hono } from 'hono'
import { getLocationHandler, getLocationSearchHandler, postLocationSearchHandler } from '../routes'

export const locationHandler = new Hono()
  .get(
    '/location',
    getLocationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/location/search',
    getLocationSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/location/search',
    postLocationSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
