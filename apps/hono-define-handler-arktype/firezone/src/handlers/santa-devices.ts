import { Hono } from 'hono'
import { getSantaDevicesHandler, getSantaDevicesIdHandler } from '../routes'

export const santaDevicesHandler = new Hono()
  .get(
    '/santa_devices',
    getSantaDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/santa_devices/:id',
    getSantaDevicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
