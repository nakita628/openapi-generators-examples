import { Hono } from 'hono'
import {
  getActionDeregisterInstancesFromLoadBalancerHandler,
  postActionDeregisterInstancesFromLoadBalancerHandler,
} from '../routes'

export const actionDeregisterInstancesFromLoadBalancerHandler = new Hono()
  .get(
    '/#Action=DeregisterInstancesFromLoadBalancer',
    getActionDeregisterInstancesFromLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeregisterInstancesFromLoadBalancer',
    postActionDeregisterInstancesFromLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
