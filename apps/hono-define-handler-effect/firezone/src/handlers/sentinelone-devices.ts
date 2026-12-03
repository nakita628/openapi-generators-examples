import { Hono } from 'hono'
import {
  getSentineloneDevicesHandler,
  getSentineloneDevicesSentineloneAgentHandler,
} from '../routes'

export const sentineloneDevicesHandler = new Hono()
  .get(
    '/sentinelone_devices',
    getSentineloneDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sentinelone_devices/:sentinelone_agent',
    getSentineloneDevicesSentineloneAgentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
