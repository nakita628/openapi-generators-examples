import { Hono } from 'hono'
import { getActionCreateLoadBalancerHandler, postActionCreateLoadBalancerHandler } from '../routes'

export const actionCreateLoadBalancerHandler = new Hono()
  .get(
    '/#Action=CreateLoadBalancer',
    getActionCreateLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateLoadBalancer',
    postActionCreateLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
