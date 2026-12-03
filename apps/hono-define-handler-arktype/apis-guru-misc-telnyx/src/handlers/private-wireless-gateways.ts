import { Hono } from 'hono'
import {
  getPrivateWirelessGatewaysHandler,
  postPrivateWirelessGatewaysHandler,
  getPrivateWirelessGatewaysIdHandler,
  deletePrivateWirelessGatewaysIdHandler,
} from '../routes'

export const privateWirelessGatewaysHandler = new Hono()
  .get(
    '/private_wireless_gateways',
    getPrivateWirelessGatewaysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/private_wireless_gateways',
    postPrivateWirelessGatewaysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/private_wireless_gateways/:id',
    getPrivateWirelessGatewaysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/private_wireless_gateways/:id',
    deletePrivateWirelessGatewaysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
