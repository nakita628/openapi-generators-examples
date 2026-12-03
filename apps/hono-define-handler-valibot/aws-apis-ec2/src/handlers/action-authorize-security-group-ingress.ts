import { Hono } from 'hono'
import {
  getActionAuthorizeSecurityGroupIngressHandler,
  postActionAuthorizeSecurityGroupIngressHandler,
} from '../routes'

export const actionAuthorizeSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeSecurityGroupIngress',
    getActionAuthorizeSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AuthorizeSecurityGroupIngress',
    postActionAuthorizeSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
