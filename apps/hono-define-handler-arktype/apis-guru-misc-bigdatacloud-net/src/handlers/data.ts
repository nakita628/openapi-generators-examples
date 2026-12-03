import { Hono } from 'hono'
import {
  getDataIpGeolocationFullHandler,
  getDataIpGeolocationWithConfidenceHandler,
} from '../routes'

export const dataHandler = new Hono()
  .get(
    '/data/ip-geolocation-full',
    getDataIpGeolocationFullHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data/ip-geolocation-with-confidence',
    getDataIpGeolocationWithConfidenceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
