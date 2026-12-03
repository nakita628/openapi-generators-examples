import { Hono } from 'hono'
import {
  getTrafficAllocationsHandler,
  postTrafficAllocationsHandler,
  getTrafficAllocationsLatestHandler,
  getTrafficAllocationsMetricsHandler,
  getTrafficAllocationsIdHandler,
} from '../routes'

export const trafficAllocationsHandler = new Hono()
  .get(
    '/traffic-allocations',
    getTrafficAllocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/traffic-allocations',
    postTrafficAllocationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/traffic-allocations/latest',
    getTrafficAllocationsLatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/traffic-allocations/metrics',
    getTrafficAllocationsMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/traffic-allocations/:id',
    getTrafficAllocationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
