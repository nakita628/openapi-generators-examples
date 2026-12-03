import { Hono } from 'hono'
import { getActionDetachVpnGatewayHandler, postActionDetachVpnGatewayHandler } from '../routes'

export const actionDetachVpnGatewayHandler = new Hono()
  .get(
    '/#Action=DetachVpnGateway',
    getActionDetachVpnGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachVpnGateway',
    postActionDetachVpnGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
