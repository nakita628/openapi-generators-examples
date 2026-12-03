import { Hono } from 'hono'
import {
  getActionCreateVpnConnectionHandler,
  postActionCreateVpnConnectionHandler,
} from '../routes'

export const actionCreateVpnConnectionHandler = new Hono()
  .get(
    '/#Action=CreateVpnConnection',
    getActionCreateVpnConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVpnConnection',
    postActionCreateVpnConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
