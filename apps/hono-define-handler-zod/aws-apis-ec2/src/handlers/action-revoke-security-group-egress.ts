import { Hono } from 'hono'
import {
  getActionRevokeSecurityGroupEgressHandler,
  postActionRevokeSecurityGroupEgressHandler,
} from '../routes'

export const actionRevokeSecurityGroupEgressHandler = new Hono()
  .get(
    '/#Action=RevokeSecurityGroupEgress',
    getActionRevokeSecurityGroupEgressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RevokeSecurityGroupEgress',
    postActionRevokeSecurityGroupEgressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
