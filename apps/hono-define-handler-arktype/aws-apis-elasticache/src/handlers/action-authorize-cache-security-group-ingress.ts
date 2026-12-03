import { Hono } from 'hono'
import {
  getActionAuthorizeCacheSecurityGroupIngressHandler,
  postActionAuthorizeCacheSecurityGroupIngressHandler,
} from '../routes'

export const actionAuthorizeCacheSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    getActionAuthorizeCacheSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AuthorizeCacheSecurityGroupIngress',
    postActionAuthorizeCacheSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
