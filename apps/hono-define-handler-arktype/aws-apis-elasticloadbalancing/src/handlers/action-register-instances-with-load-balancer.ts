import { Hono } from 'hono'
import {
  getActionRegisterInstancesWithLoadBalancerHandler,
  postActionRegisterInstancesWithLoadBalancerHandler,
} from '../routes'

export const actionRegisterInstancesWithLoadBalancerHandler = new Hono()
  .get(
    '/#Action=RegisterInstancesWithLoadBalancer',
    getActionRegisterInstancesWithLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RegisterInstancesWithLoadBalancer',
    postActionRegisterInstancesWithLoadBalancerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
