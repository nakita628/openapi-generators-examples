import { Hono } from 'hono'
import {
  getActionModifyVpnConnectionOptionsHandler,
  postActionModifyVpnConnectionOptionsHandler,
} from '../routes'

export const actionModifyVpnConnectionOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyVpnConnectionOptions',
    getActionModifyVpnConnectionOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyVpnConnectionOptions',
    postActionModifyVpnConnectionOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
