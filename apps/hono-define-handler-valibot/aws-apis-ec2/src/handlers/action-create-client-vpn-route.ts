import { Hono } from 'hono'
import {
  getActionCreateClientVpnRouteHandler,
  postActionCreateClientVpnRouteHandler,
} from '../routes'

export const actionCreateClientVpnRouteHandler = new Hono()
  .get(
    '/#Action=CreateClientVpnRoute',
    getActionCreateClientVpnRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateClientVpnRoute',
    postActionCreateClientVpnRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
