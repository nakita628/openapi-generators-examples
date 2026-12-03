import { Hono } from 'hono'
import { getSophosDevicesIdHandler, getSophosDevicesHandler } from '../routes'

export const sophosDevicesHandler = new Hono()
  .get(
    '/sophos_devices/:id',
    getSophosDevicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sophos_devices',
    getSophosDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
