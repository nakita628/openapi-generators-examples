import { Hono } from 'hono'
import { getActionDeleteVpnGatewayHandler, postActionDeleteVpnGatewayHandler } from '../routes'

export const actionDeleteVpnGatewayHandler = new Hono()
  .get(
    '/#Action=DeleteVpnGateway',
    getActionDeleteVpnGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVpnGateway',
    postActionDeleteVpnGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
