import { Hono } from 'hono'
import { getDefenderDevicesHandler, getDefenderDevicesDefenderDeviceHandler } from '../routes'

export const defenderDevicesHandler = new Hono()
  .get(
    '/defender_devices',
    getDefenderDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/defender_devices/:defender_device',
    getDefenderDevicesDefenderDeviceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
