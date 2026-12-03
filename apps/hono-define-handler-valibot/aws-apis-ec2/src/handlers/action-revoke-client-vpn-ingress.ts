import { Hono } from 'hono'
import {
  getActionRevokeClientVpnIngressHandler,
  postActionRevokeClientVpnIngressHandler,
} from '../routes'

export const actionRevokeClientVpnIngressHandler = new Hono()
  .get(
    '/#Action=RevokeClientVpnIngress',
    getActionRevokeClientVpnIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RevokeClientVpnIngress',
    postActionRevokeClientVpnIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
