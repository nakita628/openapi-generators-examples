import { Hono } from 'hono'
import { getIruDevicesIdHandler, getIruDevicesHandler } from '../routes'

export const iruDevicesHandler = new Hono()
  .get(
    '/iru_devices/:id',
    getIruDevicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/iru_devices',
    getIruDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
