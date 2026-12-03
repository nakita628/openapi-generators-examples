import { Hono } from 'hono'
import {
  getTransitionsV2DevicesTrackingIdHandler,
  getTransitionsV2HealthHandler,
  getTransitionsV2VersionHandler,
} from '../routes'

export const transitionsHandler = new Hono()
  .get(
    '/transitions/v2/devices/:trackingId',
    getTransitionsV2DevicesTrackingIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transitions/v2/health',
    getTransitionsV2HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transitions/v2/version',
    getTransitionsV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
