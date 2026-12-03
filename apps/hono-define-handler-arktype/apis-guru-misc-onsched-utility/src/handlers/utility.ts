import { Hono } from 'hono'
import { getUtilityV1HealthHeartbeatHandler, getUtilityV1HealthThreadinfoHandler } from '../routes'

export const utilityHandler = new Hono()
  .get(
    '/utility/v1/health/heartbeat',
    getUtilityV1HealthHeartbeatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/utility/v1/health/threadinfo',
    getUtilityV1HealthThreadinfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
