import { Hono } from 'hono'
import {
  getLoadBalancerIdServiceServiceIdHandler,
  putLoadBalancerIdServiceServiceIdHandler,
  deleteLoadBalancerIdServiceServiceIdHandler,
  getLoadBalancerHandler,
  postLoadBalancerHandler,
  deleteLoadBalancerIdFieldHandler,
  deleteLoadBalancerIdServiceServiceIdFieldHandler,
  postLoadBalancerIdServiceHandler,
  getLoadBalancerIdHandler,
  putLoadBalancerIdHandler,
  deleteLoadBalancerIdHandler,
} from '../routes'

export const loadBalancerHandler = new Hono()
  .get(
    '/load-balancer/:id/service/:service-id',
    getLoadBalancerIdServiceServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/load-balancer/:id/service/:service-id',
    putLoadBalancerIdServiceServiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/load-balancer/:id/service/:service-id',
    deleteLoadBalancerIdServiceServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/load-balancer',
    getLoadBalancerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/load-balancer',
    postLoadBalancerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/load-balancer/:id/:field',
    deleteLoadBalancerIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/load-balancer/:id/service/:service-id/:field',
    deleteLoadBalancerIdServiceServiceIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/load-balancer/:id/service',
    postLoadBalancerIdServiceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/load-balancer/:id',
    getLoadBalancerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/load-balancer/:id',
    putLoadBalancerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/load-balancer/:id',
    deleteLoadBalancerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
