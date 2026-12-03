import { Hono } from 'hono'
import {
  getActionRevokeSecurityGroupIngressHandler,
  postActionRevokeSecurityGroupIngressHandler,
} from '../routes'

export const actionRevokeSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=RevokeSecurityGroupIngress',
    getActionRevokeSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RevokeSecurityGroupIngress',
    postActionRevokeSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
