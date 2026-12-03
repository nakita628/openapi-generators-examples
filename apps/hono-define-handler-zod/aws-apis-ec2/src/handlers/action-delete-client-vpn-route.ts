import { Hono } from 'hono'
import {
  getActionDeleteClientVpnRouteHandler,
  postActionDeleteClientVpnRouteHandler,
} from '../routes'

export const actionDeleteClientVpnRouteHandler = new Hono()
  .get(
    '/#Action=DeleteClientVpnRoute',
    getActionDeleteClientVpnRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteClientVpnRoute',
    postActionDeleteClientVpnRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
