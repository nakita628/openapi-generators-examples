import { Hono } from 'hono'
import {
  getAllocationsAllocationGidHandler,
  putAllocationsAllocationGidHandler,
  deleteAllocationsAllocationGidHandler,
  getAllocationsHandler,
  postAllocationsHandler,
} from '../routes'

export const allocationsHandler = new Hono()
  .get(
    '/allocations/:allocation_gid',
    getAllocationsAllocationGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/allocations/:allocation_gid',
    putAllocationsAllocationGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/allocations/:allocation_gid',
    deleteAllocationsAllocationGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/allocations',
    getAllocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/allocations',
    postAllocationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
