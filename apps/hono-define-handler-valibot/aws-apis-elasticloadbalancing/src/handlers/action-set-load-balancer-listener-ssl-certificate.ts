import { Hono } from 'hono'
import {
  getActionSetLoadBalancerListenerSSLCertificateHandler,
  postActionSetLoadBalancerListenerSSLCertificateHandler,
} from '../routes'

export const actionSetLoadBalancerListenerSslCertificateHandler = new Hono()
  .get(
    '/#Action=SetLoadBalancerListenerSSLCertificate',
    getActionSetLoadBalancerListenerSSLCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetLoadBalancerListenerSSLCertificate',
    postActionSetLoadBalancerListenerSSLCertificateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
