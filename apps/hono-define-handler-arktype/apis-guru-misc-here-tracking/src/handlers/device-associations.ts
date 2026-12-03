import { Hono } from 'hono'
import {
  getDeviceAssociationsV2HealthHandler,
  getDeviceAssociationsV2VersionHandler,
  getDeviceAssociationsV2TrackingIdGeofencesHandler,
} from '../routes'

export const deviceAssociationsHandler = new Hono()
  .get(
    '/device-associations/v2/health',
    getDeviceAssociationsV2HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/device-associations/v2/version',
    getDeviceAssociationsV2VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/device-associations/v2/:trackingId/geofences',
    getDeviceAssociationsV2TrackingIdGeofencesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
