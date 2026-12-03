import { Hono } from 'hono'
import {
  getActionRevokeClusterSecurityGroupIngressHandler,
  postActionRevokeClusterSecurityGroupIngressHandler,
} from '../routes'

export const actionRevokeClusterSecurityGroupIngressHandler = new Hono()
  .get(
    '/#Action=RevokeClusterSecurityGroupIngress',
    getActionRevokeClusterSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RevokeClusterSecurityGroupIngress',
    postActionRevokeClusterSecurityGroupIngressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
