import { Hono } from 'hono'
import { getActionDeleteLoadBalancerHandler, postActionDeleteLoadBalancerHandler } from '../routes'

export const actionDeleteLoadBalancerHandler = new Hono()
  .get(
    '/#Action=DeleteLoadBalancer',
    getActionDeleteLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteLoadBalancer',
    postActionDeleteLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
