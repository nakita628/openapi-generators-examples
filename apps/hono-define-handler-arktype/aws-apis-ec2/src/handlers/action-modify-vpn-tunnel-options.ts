import { Hono } from 'hono'
import {
  getActionModifyVpnTunnelOptionsHandler,
  postActionModifyVpnTunnelOptionsHandler,
} from '../routes'

export const actionModifyVpnTunnelOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyVpnTunnelOptions',
    getActionModifyVpnTunnelOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpnTunnelOptions',
    postActionModifyVpnTunnelOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
