import { Hono } from 'hono'
import {
  getActionCreateClientVpnEndpointHandler,
  postActionCreateClientVpnEndpointHandler,
} from '../routes'

export const actionCreateClientVpnEndpointHandler = new Hono()
  .get(
    '/#Action=CreateClientVpnEndpoint',
    getActionCreateClientVpnEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateClientVpnEndpoint',
    postActionCreateClientVpnEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
