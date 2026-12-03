import { Hono } from 'hono'
import {
  getActionDetachLoadBalancerFromSubnetsHandler,
  postActionDetachLoadBalancerFromSubnetsHandler,
} from '../routes'

export const actionDetachLoadBalancerFromSubnetsHandler = new Hono()
  .get(
    '/#Action=DetachLoadBalancerFromSubnets',
    getActionDetachLoadBalancerFromSubnetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachLoadBalancerFromSubnets',
    postActionDetachLoadBalancerFromSubnetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
