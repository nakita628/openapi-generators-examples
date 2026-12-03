import { Hono } from 'hono'
import {
  getActionApplySecurityGroupsToLoadBalancerHandler,
  postActionApplySecurityGroupsToLoadBalancerHandler,
} from '../routes'

export const actionApplySecurityGroupsToLoadBalancerHandler = new Hono()
  .get(
    '/#Action=ApplySecurityGroupsToLoadBalancer',
    getActionApplySecurityGroupsToLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ApplySecurityGroupsToLoadBalancer',
    postActionApplySecurityGroupsToLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
