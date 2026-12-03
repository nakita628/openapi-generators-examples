import { Hono } from 'hono'
import {
  getActionModifyClientVpnEndpointHandler,
  postActionModifyClientVpnEndpointHandler,
} from '../routes'

export const actionModifyClientVpnEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyClientVpnEndpoint',
    getActionModifyClientVpnEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyClientVpnEndpoint',
    postActionModifyClientVpnEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
