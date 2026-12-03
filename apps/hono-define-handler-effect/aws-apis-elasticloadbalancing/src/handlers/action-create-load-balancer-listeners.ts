import { Hono } from 'hono'
import {
  getActionCreateLoadBalancerListenersHandler,
  postActionCreateLoadBalancerListenersHandler,
} from '../routes'

export const actionCreateLoadBalancerListenersHandler = new Hono()
  .get(
    '/#Action=CreateLoadBalancerListeners',
    getActionCreateLoadBalancerListenersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateLoadBalancerListeners',
    postActionCreateLoadBalancerListenersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
