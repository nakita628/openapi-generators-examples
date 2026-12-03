import { Hono } from 'hono'
import {
  getActionAuthorizeSecurityGroupEgressHandler,
  postActionAuthorizeSecurityGroupEgressHandler,
} from '../routes'

export const actionAuthorizeSecurityGroupEgressHandler = new Hono()
  .get(
    '/#Action=AuthorizeSecurityGroupEgress',
    getActionAuthorizeSecurityGroupEgressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AuthorizeSecurityGroupEgress',
    postActionAuthorizeSecurityGroupEgressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
