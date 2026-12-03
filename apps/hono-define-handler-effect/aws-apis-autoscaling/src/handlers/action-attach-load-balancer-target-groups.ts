import { Hono } from 'hono'
import {
  getActionAttachLoadBalancerTargetGroupsHandler,
  postActionAttachLoadBalancerTargetGroupsHandler,
} from '../routes'

export const actionAttachLoadBalancerTargetGroupsHandler = new Hono()
  .get(
    '/#Action=AttachLoadBalancerTargetGroups',
    getActionAttachLoadBalancerTargetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachLoadBalancerTargetGroups',
    postActionAttachLoadBalancerTargetGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
