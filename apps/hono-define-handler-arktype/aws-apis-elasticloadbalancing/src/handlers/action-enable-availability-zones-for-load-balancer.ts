import { Hono } from 'hono'
import {
  getActionEnableAvailabilityZonesForLoadBalancerHandler,
  postActionEnableAvailabilityZonesForLoadBalancerHandler,
} from '../routes'

export const actionEnableAvailabilityZonesForLoadBalancerHandler = new Hono()
  .get(
    '/#Action=EnableAvailabilityZonesForLoadBalancer',
    getActionEnableAvailabilityZonesForLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableAvailabilityZonesForLoadBalancer',
    postActionEnableAvailabilityZonesForLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
