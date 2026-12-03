import { Hono } from 'hono'
import { getServiceOfferingNodesHandler, getServiceOfferingNodesIdHandler } from '../routes'

export const serviceOfferingNodesHandler = new Hono()
  .get(
    '/service_offering_nodes',
    getServiceOfferingNodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_offering_nodes/:id',
    getServiceOfferingNodesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
