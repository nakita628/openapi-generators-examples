import { Hono } from 'hono'
import {
  getActionCreateVpnConnectionRouteHandler,
  postActionCreateVpnConnectionRouteHandler,
} from '../routes'

export const actionCreateVpnConnectionRouteHandler = new Hono()
  .get(
    '/#Action=CreateVpnConnectionRoute',
    getActionCreateVpnConnectionRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateVpnConnectionRoute',
    postActionCreateVpnConnectionRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
