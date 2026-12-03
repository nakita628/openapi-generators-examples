import { Hono } from 'hono'
import {
  getActionCreateLoadBalancerPolicyHandler,
  postActionCreateLoadBalancerPolicyHandler,
} from '../routes'

export const actionCreateLoadBalancerPolicyHandler = new Hono()
  .get(
    '/#Action=CreateLoadBalancerPolicy',
    getActionCreateLoadBalancerPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateLoadBalancerPolicy',
    postActionCreateLoadBalancerPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
