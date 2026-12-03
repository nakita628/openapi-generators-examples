import { Hono } from 'hono'
import {
  getActionAuthorizeDBSecurityGroupIngressHandler,
  postActionAuthorizeDBSecurityGroupIngressHandler,
} from '../routes'

export const actionAuthorizeDbSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=AuthorizeDBSecurityGroupIngress',
    getActionAuthorizeDBSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AuthorizeDBSecurityGroupIngress',
    postActionAuthorizeDBSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
