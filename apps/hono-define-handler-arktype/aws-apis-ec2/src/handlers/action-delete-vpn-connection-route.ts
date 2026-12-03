import { Hono } from 'hono'
import {
  getActionDeleteVpnConnectionRouteHandler,
  postActionDeleteVpnConnectionRouteHandler,
} from '../routes'

export const actionDeleteVpnConnectionRouteHandler = new Hono()
  .get(
    '/#Action=DeleteVpnConnectionRoute',
    getActionDeleteVpnConnectionRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteVpnConnectionRoute',
    postActionDeleteVpnConnectionRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
