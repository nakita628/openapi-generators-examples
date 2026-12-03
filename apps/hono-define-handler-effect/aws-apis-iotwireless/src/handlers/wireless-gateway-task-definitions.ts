import { Hono } from 'hono'
import {
  getWirelessGatewayTaskDefinitionsHandler,
  postWirelessGatewayTaskDefinitionsHandler,
  getWirelessGatewayTaskDefinitionsIdHandler,
  deleteWirelessGatewayTaskDefinitionsIdHandler,
} from '../routes'

export const wirelessGatewayTaskDefinitionsHandler = new Hono()
  .get(
    '/wireless-gateway-task-definitions',
    getWirelessGatewayTaskDefinitionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wireless-gateway-task-definitions',
    postWirelessGatewayTaskDefinitionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless-gateway-task-definitions/:Id',
    getWirelessGatewayTaskDefinitionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless-gateway-task-definitions/:Id',
    deleteWirelessGatewayTaskDefinitionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
