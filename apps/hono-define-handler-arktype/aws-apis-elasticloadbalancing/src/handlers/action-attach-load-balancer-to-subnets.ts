import { Hono } from 'hono'
import {
  getActionAttachLoadBalancerToSubnetsHandler,
  postActionAttachLoadBalancerToSubnetsHandler,
} from '../routes'

export const actionAttachLoadBalancerToSubnetsHandler = new Hono()
  .get(
    '/#Action=AttachLoadBalancerToSubnets',
    getActionAttachLoadBalancerToSubnetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachLoadBalancerToSubnets',
    postActionAttachLoadBalancerToSubnetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
