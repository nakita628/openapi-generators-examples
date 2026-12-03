import { Hono } from 'hono'
import {
  getActionDetachLoadBalancerTargetGroupsHandler,
  postActionDetachLoadBalancerTargetGroupsHandler,
} from '../routes'

export const actionDetachLoadBalancerTargetGroupsHandler = new Hono()
  .get(
    '/#Action=DetachLoadBalancerTargetGroups',
    getActionDetachLoadBalancerTargetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachLoadBalancerTargetGroups',
    postActionDetachLoadBalancerTargetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
