import { Hono } from 'hono'
import {
  getActionModifyLoadBalancerAttributesHandler,
  postActionModifyLoadBalancerAttributesHandler,
} from '../routes'

export const actionModifyLoadBalancerAttributesHandler = new Hono()
  .get(
    '/#Action=ModifyLoadBalancerAttributes',
    getActionModifyLoadBalancerAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyLoadBalancerAttributes',
    postActionModifyLoadBalancerAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
