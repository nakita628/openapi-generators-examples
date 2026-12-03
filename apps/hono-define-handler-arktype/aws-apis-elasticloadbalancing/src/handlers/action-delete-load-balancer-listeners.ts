import { Hono } from 'hono'
import {
  getActionDeleteLoadBalancerListenersHandler,
  postActionDeleteLoadBalancerListenersHandler,
} from '../routes'

export const actionDeleteLoadBalancerListenersHandler = new Hono()
  .get(
    '/#Action=DeleteLoadBalancerListeners',
    getActionDeleteLoadBalancerListenersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteLoadBalancerListeners',
    postActionDeleteLoadBalancerListenersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
