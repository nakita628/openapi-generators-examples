import { Hono } from 'hono'
import {
  getActionTerminateClientVpnConnectionsHandler,
  postActionTerminateClientVpnConnectionsHandler,
} from '../routes'

export const actionTerminateClientVpnConnectionsHandler = new Hono()
  .get(
    '/#Action=TerminateClientVpnConnections',
    getActionTerminateClientVpnConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TerminateClientVpnConnections',
    postActionTerminateClientVpnConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
