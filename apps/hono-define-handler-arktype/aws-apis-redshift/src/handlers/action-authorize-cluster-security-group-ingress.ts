import { Hono } from 'hono'
import {
  getActionAuthorizeClusterSecurityGroupIngressHandler,
  postActionAuthorizeClusterSecurityGroupIngressHandler,
} from '../routes'

export const actionAuthorizeClusterSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeClusterSecurityGroupIngress',
    getActionAuthorizeClusterSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AuthorizeClusterSecurityGroupIngress',
    postActionAuthorizeClusterSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
