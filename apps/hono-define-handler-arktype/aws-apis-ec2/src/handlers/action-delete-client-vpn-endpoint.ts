import { Hono } from 'hono'
import {
  getActionDeleteClientVpnEndpointHandler,
  postActionDeleteClientVpnEndpointHandler,
} from '../routes'

export const actionDeleteClientVpnEndpointHandler = new Hono()
  .get(
    '/#Action=DeleteClientVpnEndpoint',
    getActionDeleteClientVpnEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteClientVpnEndpoint',
    postActionDeleteClientVpnEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
