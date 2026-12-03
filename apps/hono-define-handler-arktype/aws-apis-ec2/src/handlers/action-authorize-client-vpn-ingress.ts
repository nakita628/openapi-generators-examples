import { Hono } from 'hono'
import {
  getActionAuthorizeClientVpnIngressHandler,
  postActionAuthorizeClientVpnIngressHandler,
} from '../routes'

export const actionAuthorizeClientVpnIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeClientVpnIngress',
    getActionAuthorizeClientVpnIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AuthorizeClientVpnIngress',
    postActionAuthorizeClientVpnIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
