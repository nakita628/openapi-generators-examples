import { Hono } from 'hono'
import { getActionCreateVpnGatewayHandler, postActionCreateVpnGatewayHandler } from '../routes'

export const actionCreateVpnGatewayHandler = new Hono()
  .get(
    '/#Action=CreateVpnGateway',
    getActionCreateVpnGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVpnGateway',
    postActionCreateVpnGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
