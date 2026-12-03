import { Hono } from 'hono'
import { getActionReplaceVpnTunnelHandler, postActionReplaceVpnTunnelHandler } from '../routes'

export const actionReplaceVpnTunnelHandler = new Hono()
  .get(
    '/#Action=ReplaceVpnTunnel',
    getActionReplaceVpnTunnelHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReplaceVpnTunnel',
    postActionReplaceVpnTunnelHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
