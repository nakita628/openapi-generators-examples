import { Hono } from 'hono'
import {
  getActionDisableAvailabilityZonesForLoadBalancerHandler,
  postActionDisableAvailabilityZonesForLoadBalancerHandler,
} from '../routes'

export const actionDisableAvailabilityZonesForLoadBalancerHandler = new Hono()
  .get(
    '/#Action=DisableAvailabilityZonesForLoadBalancer',
    getActionDisableAvailabilityZonesForLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableAvailabilityZonesForLoadBalancer',
    postActionDisableAvailabilityZonesForLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
