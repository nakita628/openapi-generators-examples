import { Hono } from 'hono'
import {
  getActionDeleteVpnConnectionHandler,
  postActionDeleteVpnConnectionHandler,
} from '../routes'

export const actionDeleteVpnConnectionHandler = new Hono()
  .get(
    '/#Action=DeleteVpnConnection',
    getActionDeleteVpnConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVpnConnection',
    postActionDeleteVpnConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
