import { Hono } from 'hono'
import {
  getActionGetVpnTunnelReplacementStatusHandler,
  postActionGetVpnTunnelReplacementStatusHandler,
} from '../routes'

export const actionGetVpnTunnelReplacementStatusHandler = new Hono()
  .get(
    '/#Action=GetVpnTunnelReplacementStatus',
    getActionGetVpnTunnelReplacementStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetVpnTunnelReplacementStatus',
    postActionGetVpnTunnelReplacementStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
