import { Hono } from 'hono'
import {
  getActionDeleteLoadBalancerPolicyHandler,
  postActionDeleteLoadBalancerPolicyHandler,
} from '../routes'

export const actionDeleteLoadBalancerPolicyHandler = new Hono()
  .get(
    '/#Action=DeleteLoadBalancerPolicy',
    getActionDeleteLoadBalancerPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteLoadBalancerPolicy',
    postActionDeleteLoadBalancerPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
