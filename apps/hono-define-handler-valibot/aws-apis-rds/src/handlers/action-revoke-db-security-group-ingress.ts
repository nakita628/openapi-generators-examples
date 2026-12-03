import { Hono } from 'hono'
import {
  getActionRevokeDBSecurityGroupIngressHandler,
  postActionRevokeDBSecurityGroupIngressHandler,
} from '../routes'

export const actionRevokeDbSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=RevokeDBSecurityGroupIngress',
    getActionRevokeDBSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RevokeDBSecurityGroupIngress',
    postActionRevokeDBSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
