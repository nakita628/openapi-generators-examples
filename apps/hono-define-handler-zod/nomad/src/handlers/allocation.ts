import { Hono } from 'hono'
import {
  getAllocationAllocIDHandler,
  getAllocationAllocIDServicesHandler,
  postAllocationAllocIDStopHandler,
} from '../routes'

export const allocationHandler = new Hono()
  .get(
    '/allocation/:allocID',
    getAllocationAllocIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/allocation/:allocID/services',
    getAllocationAllocIDServicesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/allocation/:allocID/stop',
    postAllocationAllocIDStopHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
