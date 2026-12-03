import { Hono } from 'hono'
import {
  getActionSetLoadBalancerPoliciesOfListenerHandler,
  postActionSetLoadBalancerPoliciesOfListenerHandler,
} from '../routes'

export const actionSetLoadBalancerPoliciesOfListenerHandler = new Hono()
  .get(
    '/#Action=SetLoadBalancerPoliciesOfListener',
    getActionSetLoadBalancerPoliciesOfListenerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetLoadBalancerPoliciesOfListener',
    postActionSetLoadBalancerPoliciesOfListenerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
