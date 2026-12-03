import { Hono } from 'hono'
import { getIntuneDevicesIdHandler, getIntuneDevicesHandler } from '../routes'

export const intuneDevicesHandler = new Hono()
  .get(
    '/intune_devices/:id',
    getIntuneDevicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/intune_devices',
    getIntuneDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
