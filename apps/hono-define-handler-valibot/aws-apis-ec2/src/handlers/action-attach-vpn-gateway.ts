import { Hono } from 'hono'
import { getActionAttachVpnGatewayHandler, postActionAttachVpnGatewayHandler } from '../routes'

export const actionAttachVpnGatewayHandler = new Hono()
  .get(
    '/#Action=AttachVpnGateway',
    getActionAttachVpnGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachVpnGateway',
    postActionAttachVpnGatewayHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
