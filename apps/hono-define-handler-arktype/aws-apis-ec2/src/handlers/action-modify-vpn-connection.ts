import { Hono } from 'hono'
import {
  getActionModifyVpnConnectionHandler,
  postActionModifyVpnConnectionHandler,
} from '../routes'

export const actionModifyVpnConnectionHandler = new Hono()
  .get(
    '/#Action=ModifyVpnConnection',
    getActionModifyVpnConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpnConnection',
    postActionModifyVpnConnectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
