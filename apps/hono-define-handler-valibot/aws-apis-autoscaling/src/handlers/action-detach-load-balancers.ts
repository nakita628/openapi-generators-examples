import { Hono } from 'hono'
import {
  getActionDetachLoadBalancersHandler,
  postActionDetachLoadBalancersHandler,
} from '../routes'

export const actionDetachLoadBalancersHandler = new Hono()
  .get(
    '/#Action=DetachLoadBalancers',
    getActionDetachLoadBalancersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachLoadBalancers',
    postActionDetachLoadBalancersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
