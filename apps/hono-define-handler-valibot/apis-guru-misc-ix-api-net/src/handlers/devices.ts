import { Hono } from 'hono'
import { getDevicesHandler, getDevicesIdHandler } from '../routes'

export const devicesHandler = new Hono()
  .get(
    '/devices',
    getDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id',
    getDevicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
