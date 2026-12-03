import { Hono } from 'hono'
import {
  getNetworkDevicesHandler,
  deleteNetworkDevicesDeviceIdHandler,
  getNetworkGatewayHandler,
  getNetworkRoutesHandler,
  getNetworkInterfacesHandler,
} from '../routes'

export const networkHandler = new Hono()
  .get(
    '/network/devices',
    getNetworkDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/network/devices/:device_id',
    deleteNetworkDevicesDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network/gateway',
    getNetworkGatewayHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network/routes',
    getNetworkRoutesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/network/interfaces',
    getNetworkInterfacesHandler(async (c) => { throw new Error('Not implemented') }),
  )
