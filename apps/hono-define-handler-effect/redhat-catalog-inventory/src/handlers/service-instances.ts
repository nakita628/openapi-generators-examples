import { Hono } from 'hono'
import { getServiceInstancesHandler, getServiceInstancesIdHandler } from '../routes'

export const serviceInstancesHandler = new Hono()
  .get(
    '/service_instances',
    getServiceInstancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_instances/:id',
    getServiceInstancesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
