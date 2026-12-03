import { Hono } from 'hono'
import {
  getActionSetLoadBalancerPoliciesForBackendServerHandler,
  postActionSetLoadBalancerPoliciesForBackendServerHandler,
} from '../routes'

export const actionSetLoadBalancerPoliciesForBackendServerHandler = new Hono()
  .get(
    '/#Action=SetLoadBalancerPoliciesForBackendServer',
    getActionSetLoadBalancerPoliciesForBackendServerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetLoadBalancerPoliciesForBackendServer',
    postActionSetLoadBalancerPoliciesForBackendServerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
