import { Hono } from 'hono'
import { getOtaUpdatesHandler, getOtaUpdatesIdHandler } from '../routes'

export const otaUpdatesHandler = new Hono()
  .get(
    '/ota_updates',
    getOtaUpdatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ota_updates/:id',
    getOtaUpdatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
